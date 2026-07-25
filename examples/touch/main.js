import '../assets/style.css';
import './style.css';
import { interactive } from '../../src/index';

document.addEventListener("DOMContentLoaded", function () {

    // get all objects in the document
    const objects = document.querySelectorAll(".object");

    // make all objects interactive
    Array.prototype.forEach.call(objects, (obj) => {
        interactive(obj, {
            debug: true
        }).then((transformer) => {
            console.log('transformer for', transformer, obj);
        });
    });
});