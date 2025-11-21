import * as core from "@actions/core";
import * as github from "@actions/github";

try {
  // Obtenemos `who-to-greet` definida como entrada en action.yml
  const nameToGreet = core.getInput("who-to-greet");
  core.info(`Hello ${nameToGreet}!`);

  // Obtener la fhora actual y retornar como salida
  const time = new Date().toTimeString();
  core.setOutput("time", time);

  // Obtener el JSON para mostrarlo como salida en la consola del workflow en GitHub
  const payload = JSON.stringify(github.context.payload, undefined, 2);
  core.info(`The event payload: ${payload}`);
} catch (error) {
  core.setFailed(error.message);
}