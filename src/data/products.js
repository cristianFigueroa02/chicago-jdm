const imageFiles = import.meta.glob("../assets/images/products/*/*", {
  eager: true,
  query: "?url",
  import: "default",
});

function getMotorImages(folder) {
  return Object.entries(imageFiles)
    .filter(([path]) => {
      const folderName = path.split("/").at(-2);

      const extension = path.split(".").pop().toLowerCase();
      const validExtensions = ["jpg", "jpeg", "png", "webp"];

      return folderName === folder && validExtensions.includes(extension);
    })
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, image]) => {
      // Si Vite entrega una función, resolvemos la ruta del archivo.
      return typeof image === "function"
        ? new URL(path, import.meta.url).href
        : image;
    });
}

// Catálogo de motores.
export const products = [
  {
    id: 1,
    number: "01",
    name: "Silverado 1500 / Tahoe 5.3L 2016",
    description:
      "Motor Chevrolet 5.3L compatible con Silverado 1500 y Tahoe, modelo 2016.",
    images: getMotorImages("silverado-tahoe-2016"),
  },
  {
    id: 2,
    number: "02",
    name: "Dodge RAM 5.7L 2013",
    description: "Motor HEMI 5.7L para Dodge RAM, modelo 2013.",
    images: getMotorImages("dodge-ram-2013"),
  },
  {
    id: 3,
    number: "03",
    name: "Ford F-150 5.0L 2012",
    description: "Motor 5.0L compatible con Ford F-150, modelo 2012.",
    images: getMotorImages("ford-f150-2012"),
  },
  {
    id: 4,
    number: "04",
    name: "Jeep Wrangler 3.6L 2016",
    description: "Motor 3.6L Pentastar para Jeep Wrangler, modelo 2016.",
    images: getMotorImages("jeep-wrangler-2016"),
  },
  {
    id: 5,
    number: "05",
    name: "Toyota Camry 3.5L 2GRFE 2011",
    description: "Motor 3.5L referencia 2GR-FE para Toyota Camry, modelo 2011.",
    images: getMotorImages("toyota-camry-2011"),
  },
  {
    id: 6,
    number: "06",
    name: "Honda Accord 2.4L K24A 2009",
    description: "Motor 2.4L referencia K24A para Honda Accord, modelo 2009.",
    images: getMotorImages("honda-accord-k24a-2009"),
  },
  {
    id: 7,
    number: "07",
    name: "Honda Accord 3.5L J35Z2 2011",
    description: "Motor 3.5L referencia J35Z2 para Honda Accord, modelo 2011.",
    images: getMotorImages("honda-accord-j35z2-2011"),
  },
  {
    id: 8,
    number: "08",
    name: "Honda Civic 1.8L 2007",
    description: "Motor 1.8L para Honda Civic, modelo 2007.",
    images: getMotorImages("honda-civic-2007"),
  },
  {
    id: 9,
    number: "09",
    name: "Nissan Altima 2.5L QR25DE 2006",
    description:
      "Motor 2.5L referencia QR25DE para Nissan Altima, modelo 2006.",
    images: getMotorImages("nissan-altima-2006"),
  },
].map((product) => ({
  ...product,
  image: product.images[0] || "",
  imageAlt: `Motor ${product.name}`,
}));

// Comprobación temporal.
console.log(
  "Imágenes encontradas por motor:",
  products.map((product) => ({
    motor: product.name,
    cantidad: product.images.length,
    primeraImagen: product.image,
  }))
);
