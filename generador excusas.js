const action = ["olvidó", "colapso", "creo", "perdio"];

const what = ["mi tarea", "mi teléfono", "desastre", "mi dinero"];

const when = ["esta mañana", "ayer", "la semana pasada", "hace un rato"];

const who = ["mi perro", "mi gato", "mi hermano", "mi vecina"];

const randomWho = who[Math.floor(Math.random() * who.length)];

const randomAction = action[Math.floor(Math.random() * action.length)];

const randomWhat = what[Math.floor(Math.random() * what.length)];

const randomWhen = when[Math.floor(Math.random() * when.length)];

const excuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}`;

console.log(excuse);