import '../assets/style.css';
import './style.css';
import { interactive } from '../../src/index';

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM fully loaded and parsed");

    // get all objects in the document
    const objects = document.querySelectorAll(".object");

    // make all objects interactive
    Array.prototype.forEach.call(objects, (obj) => {
        interactive(obj, {
            // pinch: false
            debug: true
        });
    });
});