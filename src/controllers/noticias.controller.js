import Noticias from "../models/Noticia.js";
import { getNoticias } from "../bin/indexNoticias.js";
import { getNovedades } from "../bin/indexNovedades.js";
import { enviaMensaje } from "../bin/sendM.cjs";

export const renderNoticiaForm = (req, res) => res.render("noticias/new-noticia");

export const createNewNoticia = async (req, res) => {
  const { title, description, tipo } = req.body;
  const errors = [];
  if (!title) {
    errors.push({ text: "Please Write a Title." });
  }
  if (!description) {
    errors.push({ text: "Please Write a Description" });
  }
  if (!tipo) {
    errors.push({ text: "Please Select a Type" });
  }
  if (errors.length > 0)
    return res.render("noticias/new-noticia", {
      errors,
      title,
      description,
      tipo,
    });

  const newNoticia = new Noticias({ title, description, fecha, tipo });
  await newNoticia.save();
  req.flash("success_msg", "Noticia Added Successfully");
  res.redirect("/noticias");
};

export const renderNoticias = async (req, res) => {
  const noticias = await Noticias.find({}).sort({  createdAt: -1  }).lean();
    // console.log(noticias);
  res.render("noticias/all-noticias", { noticias });
};

/// La función para revisar noticias / novedades
export const revisarWebNoticias = async (req, res) => {
  // registramos la noticia actual
  const ultimaNoticia = await Noticias.findOne({ tipo: "noticias" }).sort({ createdAt: -1 }).lean();
  // console.log(ultimaNoticia);
  // ahora comprueba si hay alguna novedad en la web
  const listaNoticias = await getNoticias();
  // si la url (en description) de la noticia más reciente es igual a la url de la última noticia registrada, no hace nada, si no, graba la nueva noticia
  if (listaNoticias.length === 0) {
    console.log("No hay 'noticias' nuevas");
    return res.redirect("/noticias");
  }
  if (ultimaNoticia && listaNoticias[0].description === ultimaNoticia.description) {
    console.log("No hay 'noticias' nuevas");
    return res.redirect("/noticias");
  }// si hay una noticia nueva, la graba
  console.log("Grabando 'noticias' nuevas...");
  const grabar = await grabarUnaListaDeNoticias(listaNoticias);
  console.log(grabar);
  // mensaje flash
    req.flash("success_msg", "Noticia añadida.");
// envía mensaje por telegram
  await enviaMensaje(`Noticia en la web: \n "${listaNoticias[0].title}"\n${listaNoticias[0].description}`);
  // termina yendo a comprobar si hay novedades  
  res.redirect("/noticias");   //////
}

// La función para revisar noticias / novedades
export const revisarWebNovedades = async (req, res) => {
  // registramos la novedad actual
  const ultimaNovedad = await Noticias.findOne({ tipo: "novedades" }).sort({ createdAt: -1 }).lean();
  // console.log(ultimaNovedad);
  // ahora comprueba si hay alguna novedad en la web  
  const listaNovedades = await getNovedades();
  // si la url (en description) de la novedad más reciente es igual a la url de la última novedad registrada, no hace nada, si no, graba la nueva novedad
  if (listaNovedades.length === 0) {
    console.log("No hay 'novedades' nuevas");
    return res.redirect("/noticias");
  }
  if (ultimaNovedad && listaNovedades[0].description === ultimaNovedad.description) {
    console.log("No hay 'novedades' nuevas");
    return res.redirect("/noticias");
  }// si hay una novedad nueva, la graba
  console.log("Grabando 'novedades' nuevas...");
  const grabar = await grabarUnaListaDeNoticias(listaNovedades); // se usa la misma función
  console.log(listaNovedades);
    // mensaje flash
    req.flash("success_msg", "Novedad añadida.");
// envía mensaje por telegram
  await enviaMensaje(`Novedad en la web: \n "${listaNovedades[0].title}"\n${listaNovedades[0].description}`);
  // termina yendo a la página de noticias y novedades para ver las más recientes
  res.redirect("/noticias");   //////
}
//####################################################################################
// ####### Función Común para grabar cualquier lista de noticias / novedades #########
//####################################################################################

const grabarUnaListaDeNoticias= async (listaNoticias) => {
  const intento = (listaNoticias.map(async (cadaNoticia) => {
    try {
      const { title, description, fecha, tipo } = cadaNoticia;
      const newNoticia = new Noticias({ title, description, fecha, tipo });
      await newNoticia.save();
      return 1;
    }
    catch (err) {
      console.log('err');
      return err;
    }
  }))
};
