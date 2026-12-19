export type Brand = "Samsung" | "Huawei" | "iPhone" | "Mobicel"

export type Product = {
  id: string
  name: string
  brand: Brand
  quality: string
  price: number
  inStock: boolean
}

export const brands: Brand[] = ["Samsung", "Huawei", "iPhone", "Mobicel"]

const slug = (brand: string, name: string) =>
  `${brand}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

function build(brand: Brand, quality: string, rows: Array<[string, number]>): Product[] {
  return rows.map(([name, price]) => ({
    id: slug(brand, name),
    name,
    brand,
    quality,
    price,
    inStock: true,
  }))
}

const samsung = build("Samsung", "ORG LCD", [
  ["A01 BIG/SMALL", 220],
  ["A02", 210],
  ["A2 CORE", 220],
  ["A3 CORE", 220],
  ["A03 CORE", 220],
  ["A03S", 250],
  ["A04", 250],
  ["A04E", 250],
  ["A04S", 250],
  ["A10", 280],
  ["A10S", 280],
  ["A11", 300],
  ["A12", 300],
  ["A13 (4G/5G)", 320],
  ["A14 (4G/5G)", 350],
  ["A20/A30", 350],
  ["A20S", 350],
  ["A21S", 380],
  ["A22 (4G)", 400],
  ["A22 (5G)", 420],
  ["A23 (4G/5G)", 450],
  ["A24", 480],
  ["A31", 400],
  ["A32 (4G)", 450],
  ["A32 (5G)", 480],
  ["A33 (5G)", 500],
  ["A34 (5G)", 550],
  ["A50", 400],
  ["A51", 450],
  ["A52 (4G/5G)", 500],
  ["A53 (5G)", 550],
  ["A54 (5G)", 600],
  ["A70", 450],
  ["A71", 500],
  ["A72", 550],
  ["A73 (5G)", 600],
  ["J2 CORE", 200],
  ["J2 PRO", 200],
  ["J4", 220],
  ["J4 PLUS", 220],
  ["J6", 250],
  ["J6 PLUS", 250],
  ["J7", 250],
  ["J7 PRO", 280],
  ["J7 PRIME", 280],
  ["J8", 300],
  ["NOTE 8", 500],
  ["NOTE 9", 550],
  ["NOTE 10", 600],
  ["NOTE 10 LITE", 650],
  ["S8", 450],
  ["S8 PLUS", 500],
  ["S9", 500],
  ["S9 PLUS", 550],
  ["S10", 600],
  ["S10 PLUS", 650],
  ["S10 LITE", 700],
  ["S20", 750],
  ["S20 PLUS", 800],
  ["S20 ULTRA", 850],
  ["S21", 900],
  ["S21 PLUS", 950],
  ["S21 ULTRA", 1000],
  ["S22", 1100],
  ["S22 PLUS", 1200],
  ["S22 ULTRA", 1300],
  ["S23", 1400],
  ["S23 PLUS", 1500],
  ["S23 ULTRA", 1600],
])

const huawei = build("Huawei", "ORG LCD", [
  ["P SMART", 300],
  ["P SMART 2019", 320],
  ["P SMART 2020", 350],
  ["P SMART 2021", 380],
  ["P30 LITE", 400],
  ["P40 LITE", 450],
  ["Y5 2019", 250],
  ["Y6 2019", 280],
  ["Y7 2019", 300],
  ["Y8P", 350],
  ["Y9 PRIME 2019", 380],
  ["NOVA Y70", 400],
  ["NOVA Y90", 450],
])

const iphone = build("iPhone", "ORG LCD", [
  ["6", 300],
  ["6S", 320],
  ["7", 350],
  ["7 PLUS", 380],
  ["8", 400],
  ["8 PLUS", 450],
  ["X", 500],
  ["XR", 550],
  ["XS", 550],
  ["XS MAX", 600],
  ["11", 650],
  ["11 PRO", 700],
  ["11 PRO MAX", 750],
  ["12 MINI", 800],
  ["12", 850],
  ["12 PRO", 900],
  ["12 PRO MAX", 950],
  ["13 MINI", 1000],
  ["13", 1100],
  ["13 PRO", 1200],
  ["13 PRO MAX", 1300],
  ["14", 1400],
  ["14 PLUS", 1500],
  ["14 PRO", 1600],
  ["14 PRO MAX", 1700],
  ["15", 1800],
  ["15 PLUS", 1900],
  ["15 PRO", 2000],
  ["15 PRO MAX", 2100],
])

const mobicel = build("Mobicel", "COMBO LCD", [
  ["FEEL", 200],
  ["FEEL LITE", 200],
  ["R6", 220],
  ["R6 PLUS", 250],
  ["RETRO", 250],
  ["VX 18", 280],
  ["VX 20", 280],
  ["VX 21", 350],
  ["PX 9", 300],
])

export const products: Product[] = [...samsung, ...huawei, ...iphone, ...mobicel]

export const productCount = products.length

export function formatRand(amount: number): string {
  return `R${amount.toLocaleString("en-ZA")}`
}

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
