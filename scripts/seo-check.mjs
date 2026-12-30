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
for (const name of ["Sonic-C05 Black","Sonic-C05 White","Sonic C19 Black"]) {
  assert.equal(co.getProductBrand(name,[]),"Sonic");
}
assert.equal(co.getProductBrand("Sonic-C05 Black",["Brand: Other"]),"Other");
assert.equal(co.getProductBrand("H110 6th Gen",[]),undefined);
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

// Warranty selections must survive a save, edit, replacement and reset without
// changing the stock line, brand or the separate seven-day return policy.
const warranty = source("src/lib/product-warranty.ts");
const baseSpecs = ["Brand: MSI", "Availability: In stock", "Memory: 8 GB"];
function saveWarranty(values, previous = []) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return warranty.withWarranty(baseSpecs, form, assert.fail, previous);
}
for (const warrantyType of warranty.WARRANTY_TYPES) {
  for (const warrantyDuration of warranty.WARRANTY_PRESETS) {
    const specs = saveWarranty({ warrantyType, warrantyDuration });
    const saved = warranty.getWarranty(specs);
    assert.equal(saved.type, warrantyType);
    assert.equal(saved.duration, warrantyDuration);
    assert.equal(saved.label, warrantyDuration + " " + warrantyType);
    assert.deepEqual(specs.slice(0, -1), baseSpecs);
    assert.equal(co.getStockStatus(specs), "In stock");
    assert.equal(co.getProductBrand("Graphics card", specs), "MSI");
  }
}
const customFields = {
  warrantyType: "Checking Warranty", warrantyDuration: "Custom Duration",
  warrantyAmount: "45", warrantyUnit: "Day",
};
const customSpecs = saveWarranty(customFields);
assert.equal(warranty.getWarranty(customSpecs).label, "45 Days Checking Warranty");
assert.deepEqual(saveWarranty({}, customSpecs), customSpecs);
assert.deepEqual(saveWarranty({warrantyType:""}, customSpecs), baseSpecs);
const none = saveWarranty({warrantyType:"No Warranty"}, customSpecs);
assert.equal(warranty.getWarranty(none).label,"No Warranty");
assert.equal(warranty.getWarranty(baseSpecs),undefined);
assert.equal(warranty.getWarranty(["Warranty: ask the supplier"]),undefined);
assert.equal(warranty.getWarranty([...customSpecs, ...none]),undefined);
for (const invalid of [{warrantyType:"Other"}, {warrantyDuration:""}, {warrantyUnit:"Hour"},
  ...["0","1.2","-1","", "45\nAvailability: In stock"].map(warrantyAmount => ({warrantyAmount}))]) {
  assert.throws(() => saveWarranty({...customFields,...invalid}), /warranty/i);
}

// Custom builds use the same stock and warranty format as individual products.
const buildFields = source("src/lib/build-specs.ts", {
  "@/lib/gamex-commerce": co, "@/lib/product-warranty": warranty,
});
const components = ["CPU: Ryzen 5 3600 (Used)", "GPU: GTX 1660 Ti"];
function saveBuildFields(values, previous = []) {
  const form = new FormData();
  form.set("specs",components.join("\n"));
  for (const [key, value] of Object.entries(values)) form.set(key,value);
  return buildFields.parseBuildSpecs(form,assert.fail,previous);
}
assert.deepEqual(saveBuildFields({stockStatus:"",warrantyType:""}),components);
for (const [stockStatus, url] of Object.entries(co.STOCK_OPTIONS)) {
  const saved = saveBuildFields({stockStatus,...customFields});
  assert.deepEqual(buildFields.buildParts(saved),components);
  assert.equal(co.stockOfferFields(saved,"CUSTOM BUILD").availability,"https://schema.org/"+url);
  assert.equal(warranty.getWarranty(saved).label,"45 Days Checking Warranty");
  assert.deepEqual(saveBuildFields({},saved),saved);
  const edit = saveBuildFields({
    specs:saved.join("\n"),stockStatus:"Pre-order",warrantyType:"No Warranty",
  },saved);
  assert.deepEqual(edit,[...components,"Availability: Pre-order","Warranty: No Warranty"]);
  assert.deepEqual(saveBuildFields({stockStatus:"",warrantyType:""},edit),components);
}
assert.throws(() => saveBuildFields({stockStatus:"__proto__"}),/stock status/i);
assert.throws(() => saveBuildFields({warrantyType:"GameX Warranty"}),/duration/i);
assert.throws(() => saveBuildFields({specs:"Availability: In stock"}),/specification/i);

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
  "@/lib/build-guide": source("src/lib/build-guide.ts"),
  "@/lib/build-label": source("src/lib/build-label.ts"),
  "@/lib/price":source("src/lib/price.ts"),
  "@/lib/catalogue-paths":source("src/lib/catalogue-paths.ts"),
  "@/lib/catalogue-order": {relatedCatalogue:()=>[]},
  "@/lib/gallery":{galleryImages:(image)=>[image]},
  "@/components/CatalogueDetailPage":{CatalogueDetailPage:()=>null},
  "@/components/Products":()=>null,
};
const guide=mocks["@/lib/build-guide"];
const oldPost={...fixture,slug:"ultimate-2026-4k-gaming-build",content:"",
  excerpt:"What does it actually take to drive 4K at high refresh rates? We spec out the dream rig — and a sensible alternative."};
assert.ok(guide.articleContent(oldPost).includes("RTX 4070 Ti SUPER"));
assert.equal(guide.articleReadTime(oldPost),"3 min read");
assert.equal(guide.articleContent({...oldPost,content:"Revised by the editor"}),"Revised by the editor");
assert.equal(guide.articleReadTime({...oldPost,content:"By the editor"}),oldPost.readTime);
assert.equal(guide.articleContent({...oldPost,slug:"different"}),oldPost.excerpt);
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
function verifyShipping(offer, amount) {
  const details = offer.shippingDetails;
  assert.equal(details["@type"],"OfferShippingDetails");
  assert.deepEqual(details.shippingDestination,{"@type":"DefinedRegion",addressCountry:"PK"});
  assert.deepEqual(details.shippingRate,{
    "@type":"MonetaryAmount", currency:"PKR",
    ...(amount === 500 ? {value:500} : {minValue:500,maxValue:amount})
  });
  assert.equal(details.deliveryTime["@type"],"ShippingDeliveryTime");
  assert.deepEqual(details.deliveryTime.handlingTime,{
    "@type":"QuantitativeValue",minValue:0,maxValue:0,unitCode:"DAY"
  });
  assert.deepEqual(details.deliveryTime.transitTime,{
    "@type":"QuantitativeValue",minValue:3,maxValue:4,unitCode:"DAY"
  });
}
verifyShipping(p.offers,1000);
assert.equal(co.getProductBrand("DDR4",["Brand: Mixed Brands"]),undefined);
assert.equal(co.getProductBrand("NVMe",["Brand: Mixed"]),undefined);
assert.deepEqual(co.offerShippingFields(undefined),{});
assert.deepEqual(co.offerShippingFields(0),{});
const detailsFor = async () => (await product.default(productParams)).props.children[2].props.item;
const originalProduct = {...fixture};
const {merchantSku} = mocks["@/lib/product-seo"];
const longId = "asus-tuf-gaming-vg249qm5f-23-8-inch-full-hd-260hz-oc-fast-ip-f19ba5c3";
assert.equal(p.sku,fixture.id);
assert.equal(merchantSku("product","a".repeat(50)),"a".repeat(50));
for(const id of [longId, "b".repeat(51), "legacy id", "記憶體"]) {
  const sku = merchantSku("product",id);
  assert.match(sku,/^[A-Za-z0-9-]{1,50}$/);
  assert.equal(sku,merchantSku("product",id));
  assert.notEqual(sku,merchantSku("build",id));
}
assert.notEqual(merchantSku("product", longId),merchantSku("product", longId.slice(0,-1)+"4"));
fixture.id = longId;
const longProduct = await getProduct();
assert.equal(longProduct.sku,merchantSku("product",longId));
assert.equal(longProduct.url,p.url);
assert.deepEqual(longProduct.offers,p.offers);
assert.equal((await product.generateMetadata(productParams)).alternates.canonical,metadata.alternates.canonical);
Object.assign(fixture, originalProduct);
for (const [category,name,limit,mixed] of [
  ["processors","Ryzen 5 5600",500,false],
  ["ram","8GB DDR4 3200MHz Desktop RAM",500,true],
  ["ram","Crucial 8GB DDR4 3200MHz",500,false],
  ["storage","256GB NVMe Gen 3",500,true],
  ["storage","Kingston NVMe SSD",500,false],
  ["storage","SATA SSD",undefined,false],
  ["motherboard","MSI B450M MORTAR",1000,false],
  ["graphics-cards","ASUS RTX 3060",1500,false],
  ["power-supply","ATX 650W",1500,false],
  ["case","Gaming Case",1500,false],
  ["gaming-monitor","ASUS TUF Gaming VG249QM5F 23.8-inch Full HD",3000,false],
  ["gaming-monitor","MSI MAG 255F X24 24.5-inch Gaming Monitor",3000,false],
  ["gaming-monitor","MSI MAG 275F E20 27-inch Gaming Monitor",3000,false],
  ["gaming-monitor","ASUS 27″ QHD",3000,false],
  ["gaming-monitor","ASUS 32-inch 240Hz",undefined,false],
  ["gaming-monitor","ASUS VG27AQ5F",undefined,false],
  ["accessories","27-inch monitor arm",undefined,false],
  ["accessories","ID-COOLING FROZN A620 PRO SE",1000,false],
  ["accessories","Thermalright Frozen Infinity 360 Black 360mm ARGB AIO Liquid CPU Cooler",1000,false],
  ["accessories","CPU Air Cooler",1000,false],
  ["accessories","Liquid Cooler ARGB Pipe Cover",undefined,false],
  ["accessories","CPU Cooler Mounting Kit",undefined,false],
  ["accessories","PWM Fan Controller",undefined,false],
  ["accessories","RAM heatsink",undefined,false],
  ["unknown","Gaming PC",undefined,false],
]) {
  Object.assign(fixture,{category,name});
  const offerProduct=await getProduct();
  const detail=await detailsFor();
  assert.equal(detail.deliveryLimit,limit,name);
  assert.equal(detail.mixedBrands,mixed,name);
  if(mixed) assert.equal(offerProduct.brand,undefined);
  if(limit) verifyShipping(offerProduct.offers,limit);
  else assert.equal(offerProduct.offers.shippingDetails,undefined);
  assert.equal(offerProduct.offers.price,"500");
}
Object.assign(fixture,{name:"8GB DDR4 3200MHz Desktop RAM",category:"ram",specs:["Brand: Crucial"]});
assert.equal((await detailsFor()).mixedBrands,false);
assert.equal((await getProduct()).brand.name,"Crucial");
Object.assign(fixture,originalProduct);
// Generic 8GB and 16GB RAM pages have separate used and new products. Match
// the visible heading and structured product name while preserving canonical URLs.
for (const capacity of [8, 16]) {
  const ramName = capacity + "GB DDR4 3200MHz Desktop RAM – PC4-25600 288-Pin UDIMM";
  Object.assign(fixture,{name:ramName,category:"ram",tag:"Used",specs:[],seo:undefined});
  const usedLabel = "Used " + ramName;
  assert.equal((await detailsFor()).name,usedLabel);
  assert.equal((await getProduct()).name,usedLabel);
  const canonical = (await product.generateMetadata(productParams)).alternates.canonical;
  Object.assign(fixture,{tag:"NEW",seo:{title:"Crucial " + capacity + "GB DDR4 3200MHz RAM Price in Pakistan | GameX"}});
  const newLabel = "New Crucial " + ramName;
  assert.equal((await detailsFor()).name,newLabel);
  assert.equal((await getProduct()).name,newLabel);
  assert.equal((await product.generateMetadata(productParams)).alternates.canonical,canonical);
}
delete fixture.seo;
Object.assign(fixture,originalProduct);
assert.deepEqual(p.offers.hasMerchantReturnPolicy,co.merchantReturnPolicy);
assert.equal(p.offers.hasMerchantReturnPolicy.returnPolicyCategory,"https://schema.org/MerchantReturnFiniteReturnWindow");
assert.equal(p.offers.hasMerchantReturnPolicy.merchantReturnDays,7);
assert.match(p.offers.hasMerchantReturnPolicy.description,/Only faulty/);
assert.equal(co.getProductBrand("Thermalright Frozen Infinity 360 Black", []),"Thermalright");
assert.equal(co.getProductBrand("8GB DDR4 3200MHz Desktop RAM", [], "Crucial 8GB DDR4 3200MHz RAM Price in Pakistan | GameX"),"Crucial");
assert.equal(co.getProductBrand("8GB DDR4 3200MHz Desktop RAM", [], "Crucial 16GB DDR4 3200MHz RAM"),undefined);
assert.equal(co.getProductBrand("8GB DDR4 3200MHz Desktop RAM", ["Brand: Generic"], "Crucial 8GB DDR4 3200MHz RAM"),undefined);
assert.equal(p.gtin,undefined);
fixture.seo={title:"Custom | GameX",description:"Exact copy",coverAlt:"Black case",tags:["case"],focusKeyword:"PC"};
const custom=await product.generateMetadata(productParams);
assert.equal(custom.title.absolute,"Custom | GameX");
assert.equal(custom.openGraph.images[0].alt,"Black case");
assert.deepEqual(custom.keywords,["PC","case"]);
assert.equal((await getProduct()).description,"Exact copy");
const oldCopy = "Buy a used AMD Ryzen 5 5600X for Rs. 35,000 with 1 Month GameX warranty. Same-day dispatch.";
fixture.seo = { description: oldCopy };
const refreshed = await product.generateMetadata(productParams);
assert.equal(refreshed.description,oldCopy.replace("35,000","500"));
assert.equal(refreshed.description,refreshed.openGraph.description);
assert.equal(refreshed.description,refreshed.twitter.description);
assert.equal(refreshed.description,(await getProduct()).description);
assert.deepEqual((await getProduct()).offers,p.offers);
assert.equal(fixture.seo.description,oldCopy);
fixture.price = null;
assert.match((await product.generateMetadata(productParams)).description,/Request a quote/);
assert.equal((await getProduct()).offers,undefined);
fixture.price = originalProduct.price;
for(const copy of ["Delivery for Rs. 500 with 1 month warranty.", "Buy two for Rs. 10,000.",oldCopy + " Shipping Rs. 500."]) {
  fixture.seo = {description:copy};
  assert.equal((await product.generateMetadata(productParams)).description,copy);
}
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
verifyShipping((await getBuild()).offers,4000);
assert.equal((await getBuild()).sku,fixture.id);
fixture.id = longId;
assert.equal((await getBuild()).sku,merchantSku("build",longId));
fixture.id = originalProduct.id;
assert.equal((await builds.default(buildParams)).props.children[2].props.item.deliveryLimit,4000);
assert.deepEqual((await getBuild()).offers.hasMerchantReturnPolicy,co.merchantReturnPolicy);
const labelsForBuilds=mocks["@/lib/build-label"];
const budget={...fixture,name:"Gaming PC Under 100,000",price:103000,specs:["CPU: Ryzen 5 2600 (Used)"]};
assert.equal(labelsForBuilds.displayBuild(budget).name,"Gaming PC with Ryzen 5 2600");
assert.equal(labelsForBuilds.buildLabel({...budget,specs:["CPU: Ci5 6th generation"]}),"Gaming PC with Core i5 6th Gen");
assert.equal(labelsForBuilds.buildLabel({...budget,name:"Studio Pro"}),"Studio Pro");
fixture.specs=["CPU: Ryzen 5 2600 (Used)","Availability: Out of stock"];
assert.notEqual((await builds.generateMetadata(buildParams)).title.absolute,gaming.title.absolute);
assert.equal((await getBuild()).offers.availability,"https://schema.org/OutOfStock");
fixture.price=null;
assert.equal((await getBuild())["@type"],"ItemPage");
const category=source("src/app/category/[slug]/page.tsx",mocks);
const labels=new Set();
for(const slug of ["motherboard","graphics-cards","ram","case","storage","power-supply","processors","accessories","gaming-monitor"]){
  fixture.slug=slug;
  const meta=await category.generateMetadata({params:Promise.resolve({slug})});
  assert.equal(meta.alternates.canonical,"/category/"+slug);
  assert.equal(meta.title.absolute,meta.openGraph.title);
  assert.ok(meta.title.absolute.endsWith("in Pakistan | GameX"));
  if (slug === "gaming-monitor") {
    assert.equal(meta.title.absolute,"Gaming Monitor Prices in Pakistan | GameX");
    assert.match(meta.description,/HDMI or DisplayPort/);
  }
  labels.add(meta.title.absolute);
}
assert.equal(labels.size,9);
const site=source("src/app/sitemap.ts",mocks);
const sitemapData=await site.default();
const urls=sitemapData.map(x=>x.url);
const policyDate=sitemapData.find(x=>x.url===co.POLICY_URL).lastModified;
assert.ok(policyDate instanceof Date);
assert.ok(sitemapData.filter(x=>/\/(product|build)\//.test(x.url)).every(x=>x.lastModified>=policyDate));
assert.ok(urls.includes(co.POLICY_URL));
const detailDate = (data,kind) => data.find(x=>x.url.includes("/"+kind+"/")).lastModified;
const beforeId = fixture.id;
fixture.id = longId;
const changedData = await site.default();
assert.deepEqual(changedData.map(x=>x.url),urls);
for (const kind of ["product","build"]) {
  assert.ok(detailDate(changedData,kind)>policyDate);
  assert.equal(detailDate(sitemapData,kind).getTime(),policyDate.getTime());
}
fixture.id = beforeId;
assert.equal(urls.length,new Set(urls).size);
assert.ok(urls.every(u=>u.startsWith("https://gamex.pk/")));
// Hostinger wraps next.config.ts and moves the original to a sibling file.
const originalConfig = read("next.config.ts").match(/["']\.\/([a-f0-9]+\.next\.config\.ts)["']/i);
const redirects=await source(originalConfig?.[1] ?? "next.config.ts").default.redirects();
assert.ok(redirects[0].source==="/build/pre-build-1" && redirects[0].destination==="https://gamex.pk/build-your-rig#ready-builds" && redirects[0].permanent);
assert.ok(redirects.some(r=>r.source==="/delivery-and-returns.html" && r.destination===co.POLICY_URL&&r.permanent));
assert.ok(redirects.some(r=>r.source==="/:path*"&&r.destination==="https://gamex.pk/:path*"&&r.permanent));
console.log("PASS: custom build stock and warranties, delivery rates, mixed brands, policy, stock, condition, brand, product offers, article canonicals, nine categories, sitemap, redirects.");
