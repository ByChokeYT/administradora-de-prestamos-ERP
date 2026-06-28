window._ = require('lodash');
window.axios = require('axios');

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
const token = document.head.querySelector('meta[name="csrf-token"]');
if (token) {
    window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
} else {
    console.error('CSRF token not found: https://laravel.com/docs/csrf#csrf-x-csrf-token');
}
window.Vue = require('vue');
window.GridStack = require('gridstack/dist/gridstack-h5.js');
window.toastr = require('toastr');
import VueFlatPickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';

Vue.use(VueFlatPickr);
import vSelect from 'vue-select'

Vue.component('v-select', vSelect)
let $=require('jquery')
window.$ = window.jQuery = $;
import 'overlayscrollbars/js/jquery.overlayScrollbars.js';
import 'jquery-ui-sortable-npm/jquery-ui-sortable.min';
require('@popperjs/core');
window.bootstrap = require('bootstrap/dist/js/bootstrap.bundle.js');
require('admin-lte');
var dt      = require( 'datatables.net-bs5' );
const Swal = require('sweetalert2')
window.Swal=Swal
import '@fortawesome/fontawesome-free/js/all.js';

// Bootstrap 5 backward compatibility shim for Bootstrap 4 data attributes
$(document).ready(function () {
    // 1. Dropdowns
    $(document).on('click', '[data-toggle="dropdown"]', function (e) {
        e.preventDefault();
        var dropdownEl = this;
        var dropdown = bootstrap.Dropdown.getOrCreateInstance(dropdownEl);
        dropdown.toggle();
    });

    // 2. Modals mapping
    $('[data-toggle="modal"]').each(function () {
        var $el = $(this);
        $el.attr('data-bs-toggle', 'modal');
        if ($el.attr('data-target')) {
            $el.attr('data-bs-target', $el.attr('data-target'));
        }
    });

    // 3. Collapse mapping
    $('[data-toggle="collapse"]').each(function () {
        var $el = $(this);
        $el.attr('data-bs-toggle', 'collapse');
        if ($el.attr('data-target')) {
            $el.attr('data-bs-target', $el.attr('data-target'));
        }
    });

    // 4. Tooltips mapping
    $('[data-toggle="tooltip"]').each(function () {
        var $el = $(this);
        $el.attr('data-bs-toggle', 'tooltip');
        new bootstrap.Tooltip(this);
    });
});

