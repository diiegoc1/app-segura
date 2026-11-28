document.querySelector("#btn-mis-datos").addEventListener("click", async () => {
  const { data, error } = await db.rpc("mis_datos");
  if (error) return alert("No se pudieron obtener tus datos: " + error.message);
  const archivo = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(archivo);
  link.download =
    "mis-datos-" + new Date().toISOString().slice(0, 10) + ".json";
  link.click();
  URL.revokeObjectURL(link.href);
});


document.querySelector("#btn-borrar-cuenta").addEventListener("click", async () => {
  const ok = confirm("Se van a borrar tu cuenta, tus eventos y tus archivos. No se puede deshacer. ¿Seguro?");
  if (!ok) return;
  const uid = (await db.auth.getUser()).data.user.id;
  const { data: archivos } = await db.storage.from("adjuntos").list(uid);
  if (archivos?.length) await db.storage.from("adjuntos").remove(archivos.map((a) => uid + "/" + a.name));
  const { error } = await db.rpc("borrar_mi_cuenta");
  if (error) return alert("No se pudo borrar la cuenta: " + error.message);
  await db.auth.signOut();
  alert("Tu cuenta y tus datos fueron borrados.");
  location.href = "index.html";
});