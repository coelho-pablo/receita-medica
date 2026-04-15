/**
 * As variáveis de ambiente nesse arquivo serão substituídas durante o deploy e o arquivo resultante irá substituir o arquivo env.js
 */

(function(window) {
    window.env = window.env || {};
  
    // Environment variables
    window["env"]["api"] = "https://prescricao.cfm.org.br/api/";

})(this);
  