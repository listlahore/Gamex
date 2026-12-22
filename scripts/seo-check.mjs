// Local regression checks. No database, write access or network requests needed.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const require = createRequire(import.meta.url);
const source = (file, mocks = {}) => {
  const result = ts.transpileModule(read(file), {
    fileName: file,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const output = {};
  const localRequire = (mod) => Object.hasOwn(mocks, mod) ? mocks[mod] : require(mod);
  // Execute only the project's TypeScript page modules with deterministic local fixtures.
  new Function("exports","require", result.outputText)(output, localRequire);
  return output;
};
const co=source("src/lib/gamex-commerce.ts");
assert.equal(co.RETURN_DAYS, 7);
assert.equal(co.POLICY_URL, "https://gamex.pk/delivery-and-returns");
assert.equal(co.merchantReturnPolicy.merchantReturnLink, co.POLICY_URL);
assert.equal(co.merchantReturnPolicy.applicableCountry,"PK");
assert.equal(co.merchantReturnPolicy.itemDefectReturnFees,"https://schema.org/FreeReturn");
assert.ok(co.merchantReturnPolicy.description.includes(co.RETURN_DAYS+" days"));
assert.equal(co.merchantReturnPolicy.returnFees,undefined);
assert.equal(co.shippingService.shippingConditions.shippingDestination.addressCountry,"PK");
assert.equal(co.shippingService.shippingConditions.shippingRate,undefined);
for (const [label, val] of Object.entries({"In stock":"InStock","Out of stock":"OutOfStock","Pre-order":"PreOrder","Backorder":"BackOrder"})) {
  const specs=["Capacity: 8GB","Availability: "+label];
  assert.equal(co.getStockStatus(specs), label);
  assert.equal(co.stockOfferFields(specs,"Used").availability,"https://schema.org/"+val);
  assert.equal(co.stockOfferFields(specs,"Used").itemCondition,"https://schema.org/UsedCondition");
}
for(const bad of [[],["NEW"],["Availability: Unconfirmed"],["Availability: In stock","Availability: Out of stock"]]){
  assert.equal(co.stockOfferFields(bad,"New").availability,undefined);
}
assert.equal(co.getProductBrand("FROZN A620 PRO SE",[]),"ID-COOLING");
assert.equal(co.getProductBrand("Ryzen 5 5600",[]),"AMD");
assert.equal(co.getProductBrand("RTX 3080",["Brand: Gigabyte"]),"Gigabyte");
assert.equal(co.getProductBrand("RAM",["Brand: Generic"]),undefined);
assert.equal(co.getProductBrand("RTX 3080",[]),undefined);
assert.equal(co.getProductBrand("GeForce RTX™ 3070 GAMING OC 8G",[]),"Gigabyte");
assert.equal(co.getProductBrand("GeForce RTX 3070 Gaming 8GB",[]),undefined);
assert.equal(co.getProductBrand("Power supply",["- Brand – ASUS"]),"ASUS");
assert.equal(co.getProductBrand("Power supply",["- Brand – ASUS","Brand: MSI"]),undefined);
assert.equal(co.getProductBrand("RTX 3060ti Gigabyte Trio",[]),"Gigabyte");
assert.equal(co.getProductBrand("ASUS motherboard",["Brand: A","Brand: B"]),undefined);

const fixture = {
  id: "test-id", slug: "test-article", name: "MSI Sample",
  title: "Sample </script> heading", description: "Sample product",
  excerpt: "Sample intro", content: "Sample text",
  publishedAt:new Date("2026-01-05T00:00:00Z"),updatedAt:new Date("2026-01-06T00:00:00Z"),
  image:"https://gamex.pk/icon.png",images:[], specs:["Availability: In stock"], price:500,
  category:"motherboard", categoryName:"Motherboards", categorySlug:"motherboard",tag:"Used",
  readTime:"1 min", isVisible:true, appliesTo:"product"
};
const query={
  select(){return this},from(){return this},where(){return this},leftJoin(){return this},
  limit(){return [fixture]},orderBy(){return [fixture]},then(done){return done([fixture])}
};
const mocks={
  "@/lib/product-seo":source("src/lib/product-seo.ts"),
  "@/db": {db:query},
  "@/db/schema": {productSeo:{},catalogueUrlReservations:{},blogPosts:{},catalogCategories:{},products:{},pcBuilderSettings:{},customBuilds:{}},
  "@/db/catalog-extensions": {catalogSubcategories:{},productSubcategoryAssignments:{}},
  "@/app/logo.png": {src:"/icon.png",width:200,height:100},
  "drizzle-orm": {and(){},eq(){},or(){},asc(){},desc(){}},
  "@/lib/gamex-commerce": co,
  "@/lib/price":source("src/lib/price.ts"),
  "@/lib/catalogue-paths":source("src/lib/catalogue-paths.ts"),
  "@/lib/catalogue-order": {relatedCatalogue:()=>[]},
  "@/lib/gallery":{galleryImages:(image)=>[image]},
  "@/components/CatalogueDetailPage":{CatalogueDetailPage:()=>null},
  "@/components/Products":()=>null,
};
const blog=source("src/app/blog/[slug]/page.tsx",mocks);
for(const slug of ["how-to-keep-gpu-cool-gaming-pc","ultimate-2026-4k-gaming-build","another article"]){
  fixture.slug=slug;
  const params=Promise.resolve({slug});
  const expected="https://gamex.pk/blog/"+encodeURIComponent(slug);
  const meta=await blog.generateMetadata({params});
  assert.equal(meta.alternates.canonical,expected);
  assert.equal(meta.openGraph.url,expected);
  const html=(await blog.default({params})).props.children.find(x=>x?.type==="script").props.dangerouslySetInnerHTML.__html;
  assert.ok(!html.includes("</script>"));
  assert.equal(JSON.parse(html).mainEntityOfPage,expected);
  assert.equal(JSON.parse(html)["@type"],"BlogPosting");
}
fixture.title = "PC advice | Cooling tips | GameX Pakistan";
const articleParams = {params:Promise.resolve({slug:fixture.slug})};
const articleMeta = await blog.generateMetadata(articleParams);
assert.equal(articleMeta.title, "PC advice | Cooling tips");
assert.equal(articleMeta.openGraph.title, articleMeta.title);
assert.equal(articleMeta.twitter.title, articleMeta.title);
const articleScript = (await blog.default(articleParams)).props.children.find(x=>x?.type==="script");
assert.equal(JSON.parse(articleScript.props.dangerouslySetInnerHTML.__html).headline, articleMeta.title);
fixture.slug="test-product";
const product=source("src/app/product/[productId]/page.tsx",mocks);
const productParams={params:Promise.resolve({productId:fixture.slug})};
const metadata=await product.generateMetadata(productParams);
assert.equal(metadata.alternates.canonical,"/product/test-product");
assert.ok(metadata.title.absolute.startsWith("Used MSI Sample"));
assert.ok(metadata.description.includes("Rs. 500"));
assert.ok(metadata.description.includes("In stock."));
const getProduct=async()=>JSON.parse((await product.default(productParams)).props.children[0].props.dangerouslySetInnerHTML.__html);
const p=await getProduct();
assert.equal(p.offers.priceCurrency,"PKR");
assert.equal(p.offers.price,"500");
assert.equal(p.offers.availability,"https://schema.org/InStock");
assert.equal(p.brand.name,"MSI");
assert.equal(p.description,metadata.description);
assert.equal(p.offers.shippingDetails,undefined);
assert.equal(p.gtin,undefined);
fixture.seo={title:"Custom | GameX",description:"Exact copy",coverAlt:"Black case",tags:["case"],focusKeyword:"PC"};
const custom=await product.generateMetadata(productParams);
assert.equal(custom.title.absolute,"Custom | GameX");
assert.equal(custom.openGraph.images[0].alt,"Black case");
assert.deepEqual(custom.keywords,["PC","case"]);
assert.equal((await getProduct()).description,"Exact copy");
fixture.seo={useExcerpt:true};
assert.equal((await product.generateMetadata(productParams)).description,fixture.description);
delete fixture.seo;
fixture.specs=[];
fixture.name="DDR4 3200";
const p2=await getProduct();
assert.equal(p2.brand,undefined);
assert.equal(p2.offers.availability,undefined);
fixture.name="Ddr4 8gb 3200mhz";
fixture.description="Some unrelated 16GB copy";
const usedMeta=await product.generateMetadata(productParams);
fixture.tag="NEW";
const newMeta=await product.generateMetadata(productParams);
assert.notEqual(usedMeta.title.absolute,newMeta.title.absolute);
assert.ok(newMeta.description.includes("New DDR4 8GB 3200MHz"));
assert.ok(!newMeta.description.includes("16GB"));
fixture.price=null;
assert.ok(!(await product.generateMetadata(productParams)).description.includes("Rs."));
assert.equal((await getProduct()).offers,undefined);
assert.equal((await getProduct())["@type"],"ItemPage");
assert.equal((await getProduct()).sku,undefined);

const builds=source("src/app/build/[buildId]/page.tsx",mocks);
const buildParams={params:Promise.resolve({buildId:fixture.slug})};
Object.assign(fixture,{name:"Gaming Pc",role:"Gaming",badge:"",price:50000,specs:["CPU: Ryzen 5 5600X (Used)"]});
const gaming=await builds.generateMetadata(buildParams);
assert.equal(gaming.title.absolute,"Gaming PC with Ryzen 5 5600X Price in Pakistan | GameX");
assert.ok(gaming.description.includes("starts at Rs. 50,000"));
const getBuild=async()=>JSON.parse((await builds.default(buildParams)).props.children[0].props.dangerouslySetInnerHTML.__html);
assert.equal((await getBuild()).name,"Gaming PC with Ryzen 5 5600X");
fixture.specs=["CPU: Ryzen 5 2600 (Used)","Availability: Out of stock"];
assert.notEqual((await builds.generateMetadata(buildParams)).title.absolute,gaming.title.absolute);
assert.equal((await getBuild()).offers.availability,"https://schema.org/OutOfStock");
fixture.price=null;
assert.equal((await getBuild())["@type"],"ItemPage");
const category=source("src/app/category/[slug]/page.tsx",mocks);
const labels=new Set();
for(const slug of ["motherboard","graphics-cards","ram","case","storage","power-supply","processors","accessories"]){
  fixture.slug=slug;
  const meta=await category.generateMetadata({params:Promise.resolve({slug})});
  assert.equal(meta.alternates.canonical,"/category/"+slug);
  assert.equal(meta.title.absolute,meta.openGraph.title);
  assert.ok(meta.title.absolute.endsWith("in Pakistan | GameX"));
  labels.add(meta.title.absolute);
}
assert.equal(labels.size,8);
const site=source("src/app/sitemap.ts",mocks);
const urls=(await site.default()).map(x=>x.url);
assert.ok(urls.includes(co.POLICY_URL));
assert.equal(urls.length,new Set(urls).size);
assert.ok(urls.every(u=>u.startsWith("https://gamex.pk/")));
// Hostinger wraps next.config.ts and moves the original to a sibling file.
const originalConfig = read("next.config.ts").match(/["']\.\/([a-f0-9]+\.next\.config\.ts)["']/i);
const redirects=await source(originalConfig?.[1] ?? "next.config.ts").default.redirects();
assert.ok(redirects.some(r=>r.source==="/delivery-and-returns.html" && r.destination===co.POLICY_URL&&r.permanent));
assert.ok(redirects.some(r=>r.source==="/:path*"&&r.destination==="https://gamex.pk/:path*"&&r.permanent));
console.log("PASS: policy, stock, condition, brand, product offers, article canonicals, eight categories, sitemap, redirects.");
