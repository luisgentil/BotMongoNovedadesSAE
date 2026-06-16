// Versión: 07 jun 2026
// Plantilla 1.0
import puppeteer from "puppeteer";

export const getNoticias = async () => {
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

  await page.goto(' https://juntadeandalucia.es/organismos/sae/servicios/actualidad/noticias.html ', {
    waitUntil: "networkidle0",
  });

  // Pulsar la aceptación de cookies (si fuera necesario, descomentar y ajustar el selector)
  // await page.click("SELECTOR_DEL_BOTON_DE_COOKIES")
  // Cargada la página, extraer los datos
  // 
  const noticiasEnWeb = await page.evaluate(() => {
  
    // Busca todos los elementos con la clase que contiene las ofertas,
    // 
    const ListaDeNoticiasEnWeb = document.querySelectorAll('.item-list');
  //
    // Convert the ListaDeOfertasEnWeb en un array iterable
    return Array.from(ListaDeNoticiasEnWeb).map((cadaNoticia) => {
    
      // Para cada Noticia extrae: título, ID, city, url
      const title       = cadaNoticia.querySelector('.res-busq-enlace').querySelector('a').innerHTML;
      const description = cadaNoticia.querySelector('.res-busq-enlace').querySelector('a').href;
      const fecha       = cadaNoticia.querySelector('.res-busq-fecha').innerText;
      const tipo        = "noticias";
      
      const hoy = new Date();
       // Devuelve los hallazgos, que se guardan en el array de return
      return { title, description, fecha, tipo};
    });
  });

  // Para mostrar los resultados de noticiasEnWeb, descomentar línea siguiente
  // console.log(noticiasEnWeb);

  // Close the browser
  await browser.close();

  // Devuelve los resultados
  return noticiasEnWeb;
};

// Para ejecutarlo aparte, descomentar la linea siguiente
// getNoticias();

// Para exportar como función:
// module.exports = {getOfertasNTTData : getOfertasNTTData};

/* Referencias
Base: 
https://www.freecodecamp.org/news/web-scraping-in-javascript-with-puppeteer/
Avanzado:
https://www.zenrows.com/blog/puppeteer-web-scraping#conclusion
*/
