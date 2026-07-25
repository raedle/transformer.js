import '../assets/style.css';
import './style.css';
import { hammerize } from '../../src/index';

document.addEventListener("DOMContentLoaded", function () {

    // get all objects in the document
    const objects = document.querySelectorAll(".object");

    // make all objects interactive
    Array.prototype.forEach.call(objects, (obj) => {
        hammerize(obj, {
            debug: true
        }).then((transformer) => {
            console.log('transformer for', transformer, obj);
        });
    });
});