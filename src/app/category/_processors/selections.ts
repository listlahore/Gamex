// The approved selection, short card titles and photo framing. All offer
// details come from the same public catalogue as the main product grid.
export type PickedProduct = { slug: string; label: string; title: string; zoom?: number };

const tufBoard: PickedProduct = { slug: "tuf-b450m-pro-gaming", label: "Motherboard", title: "ASUS TUF B450M-PRO Gaming" };
const frozn: PickedProduct = { slug: "frozn-a410-td", label: "CPU Cooler", title: "ID-COOLING FROZN A410 TD" };
const rtx3070: PickedProduct = { slug: "geforce-rtxtm-3070-gaming-oc-8g", label: "Graphics Card", title: "Gigabyte RTX 3070 Gaming OC 8GB", zoom: 1.48 };
const crucial: PickedProduct = { slug: "ddr4-16gb-3200mhz-2", label: "RAM", title: "Crucial 16GB DDR4 3200MHz" };
const ds3h: PickedProduct = { slug: "gigabyte-b450m-ds3h", label: "Motherboard", title: "Gigabyte B450M DS3H" };
const infinity: PickedProduct = { slug: "thermalright-frozen-infinity-360-black", label: "CPU Cooler", title: "Thermalright Frozen Infinity 360 Black", zoom: 1.16 };
const flow: PickedProduct = { slug: "id-cooling-flow-500-air-micro-atx-pc-case", label: "PC Case", title: "ID-COOLING Flow 500 Air" };
const ryzen5600: PickedProduct = { slug: "ryzen-5-5600", label: "Processor", title: "AMD Ryzen 5 5600" };
const batCover: PickedProduct = { slug: "bat-themed-ram-heatsink", label: "RAM Accessory", title: "Bat Themed RAM Heatsink" };
const ssd: PickedProduct = { slug: "512gb-nvme-gen-4", label: "Storage", title: "512GB NVMe Gen 4 SSD" };
const ryzen3600: PickedProduct = { slug: "ryzen-5-3600", label: "Processor", title: "AMD Ryzen 5 3600" };
const iceBlade: PickedProduct = { slug: "ice-blade-argb-ram-heatsink", label: "RAM Accessory", title: "ICE Blade ARGB RAM Heatsink" };
const ddr4: PickedProduct = { slug: "ddr4-16gb-3200mhz-2", label: "RAM", title: "16GB DDR4 3200MHz Desktop RAM" };
const msiMonitor: PickedProduct = { slug: "msi-mag-275qf-e20-27-inch-200hz-wqhd-gaming-monitor", label: "Gaming Monitor", title: "MSI MAG 275QF E20 27″ 200Hz" };
const asusPower: PickedProduct = { slug: "tuf-gaming-650w-80-bronze", label: "Power Supply", title: "ASUS TUF Gaming 650W 80+ Bronze" };
const asusMonitor: PickedProduct = { slug: "asus-tuf-gaming-vg259qm5a-240hz-fhd-gaming-monitor", label: "Gaming Monitor", title: "ASUS TUF VG259QM5A 240Hz" };
const thunderPower: PickedProduct = { slug: "thunder-tgs-850-80-bronze", label: "Power Supply", title: "Thunder TGS 850 80+ Bronze" };
const ryzen5700: PickedProduct = { slug: "ryzen-7-5700x", label: "Processor", title: "AMD Ryzen 7 5700X" };
const rtx4070: PickedProduct = { slug: "geforce-rtx-4070-gaming-oc-12g", label: "Graphics Card", title: "Gigabyte RTX 4070 Gaming OC 12GB", zoom: 1.53 };
const rx7800: PickedProduct = { slug: "gigabyte-radeon-rx-7800-xt-gaming-oc-16g", label: "Graphics Card", title: "Gigabyte RX 7800 XT Gaming OC 16GB", zoom: 1.5 };
const fan: PickedProduct = { slug: "gamex-row-fan", label: "Case Fan", title: "GameX Row Fan" };
const control: PickedProduct = { slug: "argb-mini-controller", label: "Lighting", title: "ARGB Mini Controller" };
const sonic: PickedProduct = { slug: "sonic-c05-white", label: "PC Case", title: "Sonic C05 White" };

export const selections = {
  processors: [
    tufBoard, frozn, rtx3070, crucial,
    ds3h, infinity, { ...asusPower, zoom: 1.03 }, flow,
  ],
  ram: [
    tufBoard, ryzen5600, batCover, ssd,
    ds3h, ryzen3600, iceBlade, frozn,
  ],
  storage: [
    ds3h, ryzen5600, ddr4, rtx3070,
    tufBoard, ryzen3600, frozn, flow,
  ],
  "graphics-cards": [
    msiMonitor, ryzen5600, asusPower, flow,
    asusMonitor, thunderPower, ryzen5700, tufBoard,
  ],
  motherboard: [
    ryzen5600, ddr4, ssd, frozn,
    ryzen5700, rtx3070, asusPower, flow,
  ],
  case: [
    fan, asusPower, tufBoard, frozn,
    rtx3070, control, ds3h, thunderPower,
  ],
  "power-supply": [
    rtx3070, tufBoard, ryzen5600, flow,
    rx7800, frozn, ds3h, rtx4070,
  ],
  accessories: [
    flow, ryzen5600, tufBoard, ddr4,
    sonic, ryzen5700, ds3h, asusPower,
  ],
  "gaming-monitor": [
    rtx4070, ryzen5600, rx7800, ddr4,
    rtx3070, ryzen5700, tufBoard, asusPower,
  ],
} satisfies Record<string, PickedProduct[]>;
