// Versión: 08 jun 2026
// Plantilla 1.0
import puppeteer from "puppeteer";

export const getNovedades = async () => {
  // Start a Puppeteer session with:
  // - a visible browser (`headless: false` - easier to debug because you'll see the browser in action)
  // - no default viewport (`defaultViewport: null` - website page will be in full width and height)
  const browser = await puppeteer.launch({
    headless: false, //false en dev, true cuando pase a producción
    defaultViewport: null,
  });

  // Open a new page
  const page = await browser.newPage();

  // On this new page:
  // - open the desired website
  // - wait until the dom content is loaded (HTML is ready)

  await page.goto(' https://juntadeandalucia.es/organismos/sae/servicios/actualidad/novedades.html ', {
    waitUntil: "networkidle0",
  });

  // Pulsar la aceptación de cookies (si fuera necesario, descomentar y ajustar el selector)
  // await page.click("SELECTOR_DEL_BOTON_DE_COOKIES")
  // Cargada la página, extraer los datos
  // 
  const novedadesEnWeb = await page.evaluate(() => {
  
    // Busca todos los elementos con la clase que contiene las ofertas,
    // 
    const ListaDeNovedadesEnWeb = document.querySelectorAll('.item-list');
  //
    // Convert the ListaDeOfertasEnWeb en un array iterable
    return Array.from(ListaDeNovedadesEnWeb).map((cadaNovedad) => {
    
      // Para cada Noticia extrae: título, ID, city, url
      const title       = cadaNovedad.querySelector('.views-field-field-novedades-url').querySelector('a').innerHTML;
      const description = cadaNovedad.querySelector('.views-field-field-novedades-url').querySelector('a').href;
      const fecha       = cadaNovedad.querySelector('.res-busq-fecha').innerText;
      const tipo        = "novedades";
      
      const hoy = new Date();
       // Devuelve los hallazgos, que se guardan en el array de return
      return { title, description, fecha, tipo};
    });
  });

  // Para mostrar los resultados de novedadesEnWeb, descomentar línea siguiente
  // console.log(novedadesEnWeb);

  // Close the browser
  await browser.close();

  // Devuelve los resultados
  return novedadesEnWeb;
};

// Para ejecutarlo aparte, descomentar la linea siguiente
// getNovedades();

// Para exportar como función:
// module.exports = {getOfertasNTTData : getOfertasNTTData};

/* Referencias
Base: 
https://www.freecodecamp.org/news/web-scraping-in-javascript-with-puppeteer/
Avanzado:
https://www.zenrows.com/blog/puppeteer-web-scraping#conclusion
*/
