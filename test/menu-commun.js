/* Menu commun à toutes les pages.
   Modifiez le HTML ci-dessous, entre les accents graves.
   Le même menu est alors repris sur toutes les pages. */
(function () {
    var base = new URL('./', document.currentScript.src);
    var html = `
                    <li class="nav-item">
                        <div class="dropdown navbar p-0 m-0 align-items-center position-static toggleArrow" id="menuFLSV">
                            <a class="navbar-text br-1 dropdown-toggle dropdown-caret-none me-0  cursor-pointer py-3 px-4" href="https://fleursauvageyonne.github.io/" id="navmenuFLSV" data-bs-toggle="dropdown" data-bs-auto-close="outside" data-bs-boundary="viewport" data-bs-placement="right" data-bs-trigger="hover" aria-haspopup="true" aria-expanded="false">
                                <img alt="" id="img-burger" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NDggNTEyIj48cGF0aCBkPSJNMTYgMTMyaDQxNmM4LjgzNyAwIDE2LTcuMTYzIDE2LTE2Vjc2YzAtOC44MzctNy4xNjMtMTYtMTYtMTZIMTZDNy4xNjMgNjAgMCA2Ny4xNjMgMCA3NnY0MGMwIDguODM3IDcuMTYzIDE2IDE2IDE2em0wIDE2MGg0MTZjOC44MzcgMCAxNi03LjE2MyAxNi0xNnYtNDBjMC04LjgzNy03LjE2My0xNi0xNi0xNkgxNmMtOC44MzcgMC0xNiA3LjE2My0xNiAxNnY0MGMwIDguODM3IDcuMTYzIDE2IDE2IDE2em0wIDE2MGg0MTZjOC44MzcgMCAxNi03LjE2MyAxNi0xNnYtNDBjMC04LjgzNy03LjE2My0xNi0xNi0xNkgxNmMtOC44MzcgMC0xNiA3LjE2My0xNiAxNnY0MGMwIDguODM3IDcuMTYzIDE2IDE2IDE2eiIvPjwvc3ZnPg==" class="icone-burger" />
                            </a>
                            <div class="dropdown-menu w-100 pt-3 m-0 border-end-0 border-start-0 menu-deroulant" aria-labelledby="navmenuFLSV">
                                <div class="container-fluid">
                                    <div class="container" id="megaNav">
                                        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 pb-3">
                                            <div class="col">
                                                <div class="input-group input-group-dark input-group-round">
                                                    <form class="form-inline pt-2" action="http://www.google.com/cse" id="google-cse-results-searchbox-form" method="get" accept-charset="UTF-8">
                                                        <div class="input-group menu-recherche">
                                                            <input class="form-control form-control-dark" type="text" placeholder="Rechercher" aria-label="Rechercher" name="q">
                                                            <button class="btn btn-secondary bg-dark text-white" type="button">
                                                                <img alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBkPSJNNTA1IDQ0Mi43TDQwNS4zIDM0M2MtNC41LTQuNS0xMC42LTctMTctN0gzNzJjMjcuNi0zNS4zIDQ0LTc5LjcgNDQtMTI4QzQxNiA5My4xIDMyMi45IDAgMjA4IDBTMCA5My4xIDAgMjA4czkzLjEgMjA4IDIwOCAyMDhjNDguMyAwIDkyLjctMTYuNCAxMjgtNDR2MTYuM2MwIDYuNCAyLjUgMTIuNSA3IDE3bDk5LjcgOTkuN2M5LjQgOS40IDI0LjYgOS40IDMzLjkgMGwyOC4zLTI4LjNjOS40LTkuNCA5LjQtMjQuNi4xLTM0ek0yMDggMzM2Yy03MC43IDAtMTI4LTU3LjItMTI4LTEyOCAwLTcwLjcgNTcuMi0xMjggMTI4LTEyOCA3MC43IDAgMTI4IDU3LjIgMTI4IDEyOCAwIDcwLjctNTcuMiAxMjgtMTI4IDEyOHoiLz48L3N2Zz4=" class="icone-loupe" />
                                                            </button>
                                                        </div>
                                                        <input type="hidden" name="safe" value="medium">
                                                        <input type="hidden" name="cx" value="015490402823331931679:mi_xxt6kjlg">
                                                        <input type="hidden" name="ie" value="UTF-8">
                                                        <input type="hidden" name="cof" value="FORID:0">
                                                    </form>
                                                </div>
                                                <div class="dropdown-item mt-2 ps-1 text-truncate fw-bold">Nouvelles</div>
                                                <a class="dropdown-item ps-1 text-truncate" href="https://fleursauvageyonne.github.io/flsv/acc/accueil1.htm">Notre actualité</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Présentation d’un département bourguignon" href="https://fleursauvageyonne.github.io/flsv/acc/yonne_1.htm">L'Yonne</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Météo en Bourgogne" href="http://www.meteofrance.com/previsions-meteo-france/bourgogne-franche-comte/regin08">Météo en Bourgogne</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Météo dans l’Yonne" href="http://www.meteofrance.com/previsions-meteo-france/yonne/89">Météo dans l’Yonne</a>
                                                <div class="dropdown-item mt-3 ps-1 text-truncate fw-bold">Bibliographies</div>
                                                <a class="dropdown-item ps-1 text-truncate" title="Ouvrages consultés" href="https://fleursauvageyonne.github.io/flsv/acc/biblio.htm">pour les grands</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Ouvrages consultés pour les enfants" href="https://fleursauvageyonne.github.io/flsv/acc/biblio2.htm">pour les petits</a>
                                                <div class="dropdown-item mt-3 ps-1 text-truncate fw-bold">A propos</div>
                                                <a class="dropdown-item ps-1 text-truncate" title="Remerciements" href="https://fleursauvageyonne.github.io/flsv/acc/merci.htm">Remerciements</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Liens internet" href="https://fleursauvageyonne.github.io/flsv/acc/liens.htm">Liens</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Crédits photos" href="https://fleursauvageyonne.github.io/flsv/acc/crphot.htm">Crédits photos</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Utilisation des cookies" href="https://fleursauvageyonne.github.io/flsv/acc/cookies.htm">Cookies et RGPD</a>
                                                <a class="dropdown-item ps-1 text-truncate" href="https://fleursauvageyonne.github.io/flsv/acc/accueil2.htm">Mode d'emploi</a>
                                            </div>
                                            <div class="col">
                                                <div class="dropdown-item mt-2 ps-1 text-truncate fw-bold">Vocabulaire</div>
                                                <a class="dropdown-item ps-1 text-truncate" title="Glossaire des termes botaniques" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi1.htm">Glossaire</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Mots latins" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi5.htm">Mots latins</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Couleurs latines" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi4.htm">Couleurs latines</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Nommer les végétaux" href="https://fleursauvageyonne.github.io/flsv/noms/codenomen.htm">Nommer les végétaux</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Un aperçu de l’observation des feuilles" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi3.htm">Les feuilles</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Types d’inflorescences" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi2.htm">Les inflorescences</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Dissémination végétale" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi6.htm">Les ...chories</a>
                                            </div>
                                            <div class="col">
                                                <div class="dropdown-item mt-2 ps-1 text-truncate fw-bold">Fleurs classées</div>
                                                <a class="dropdown-item ps-1 text-truncate" title="Noms latins" href="https://fleursauvageyonne.github.io/flsv/noms/noms1.htm">Noms latins </a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Noms français et vernaculaires" href="https://fleursauvageyonne.github.io/flsv/noms/noms2.htm">Noms français</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Familles botaniques" href="https://fleursauvageyonne.github.io/flsv/fambot/famlist.htm">Familles</a>
                                                <a class="dropdown-item ps-1 text-truncate" href="">Couleurs approximatives</a>
                                                <table summary="index colorimétrique" class="tableaucouleur">
                                                    <tbody>
                                                        <tr>
                                                            <td bgcolor="#fffcd6" class="multi">
                                                                <a href="https://fleursauvageyonne.github.io/flsv/var/LF15.htm">
                                                                    <img src="images/couleurs.jpg" title="fleurs multicolores">
                                                                </a>
                                                            </td>
                                                            <td bgcolor="#000000">
                                                                <a title="fleurs noires" href="https://fleursauvageyonne.github.io/flsv/black/LF12.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#8000b0">
                                                                <a title="fleurs violettes ou violet-pourpre" href="https://fleursauvageyonne.github.io/flsv/violet/LF2.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#e399ff">
                                                                <a title="fleurs mauves" href="https://fleursauvageyonne.github.io/flsv/mauve/LF14.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#1308e1">
                                                                <a title="fleurs bleu foncé" href="https://fleursauvageyonne.github.io/flsv/azur/LF3_3.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#6473c8">
                                                                <a title="Fleurs bleues" href="https://fleursauvageyonne.github.io/flsv/azur/LF3.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#dbe4ff">
                                                                <a title="fleurs bleu clair" href="https://fleursauvageyonne.github.io/flsv/azur/LF3_2.htm">&nbsp;</a>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td bgcolor="#57D53B">
                                                                <a title="fleurs vertes ou paraissant l’être" href="https://fleursauvageyonne.github.io/flsv/vert/LF5.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#8cad1f">
                                                                <a title="plantes sans fleurs" href="https://fleursauvageyonne.github.io/flsv/plssfl/Liplssfl.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#e4ec0b">
                                                                <a title="fleurs jaunâtres et jaune verdâtre" href="https://fleursauvageyonne.github.io/flsv/jaune/LF6_2.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#ffff21">
                                                                <a title="fleurs jaunes" href="https://fleursauvageyonne.github.io/flsv/jaune/LF6.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#ffea05">
                                                                <a title="fleurs jaune-orangé" href="https://fleursauvageyonne.github.io/flsv/jaune/LF6_3.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#965f00">
                                                                <a title="fleurs brunes, beiges ou marron" href="https://fleursauvageyonne.github.io/flsv/marron/LF11.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#ffa500">
                                                                <a title="fleurs orangées" href="https://fleursauvageyonne.github.io/flsv/naranja/LF7.htm">&nbsp;</a>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td bgcolor="#ffbfcb">
                                                                <a title="fleurs roses, r. violacé, r. purpurin et rose verdâtre" href="https://fleursauvageyonne.github.io/flsv/pink/LF9.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#f400a0">
                                                                <a title="fleurs fuchsia" href="https://fleursauvageyonne.github.io/flsv/fuchsia/LF8.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#af007e">
                                                                <a title="fleurs pourpres" href="https://fleursauvageyonne.github.io/flsv/pourpre/LF4.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#fe0000">
                                                                <a title="fleurs rouges" href="https://fleursauvageyonne.github.io/flsv/rouge/LF10.htm">&nbsp;</a>
                                                            </td>
                                                            <td bgcolor="#fbf9c0">
                                                                <a title="fleurs blanc crème" href="https://fleursauvageyonne.github.io/flsv/blanc/LF1_2.htm">&nbsp;</a>
                                                            </td>
                                                            <td class="swatch-cell">
                                                                <a title="fleurs blanches" href="https://fleursauvageyonne.github.io/flsv/blanc/LF1.htm">&nbsp;</a>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs des champs, des prés et des prairies" href="https://fleursauvageyonne.github.io/flsv/var/LIchpr.htm">Fleurs des champs, des prés et des prairies</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Plantes aquatiques" href="https://fleursauvageyonne.github.io/flsv/var/LFaquahydro.htm">Végétaux aquatiques</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Végétaux toxiques et mortels" href="https://fleursauvageyonne.github.io/flsv/var/LFtx.htm">Végétaux toxiques</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Orchidaceae" href="https://fleursauvageyonne.github.io/flsv/orchid/Liorchid.htm">Orchidées</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Holo- ou hémiparasites" href="https://fleursauvageyonne.github.io/flsv/orob/oroblist.htm">Orobanchaceae</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Les laiches" href="https://fleursauvageyonne.github.io/flsv/carex/licrx.htm">Carex (un genre)</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Les graminées" href="https://fleursauvageyonne.github.io/flsv/poac/Lipoac.htm">Poaceae (une famille)</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Arbres, arbustes, arbrisseaux..." href="https://fleursauvageyonne.github.io/flsv/arbres/LArbres.htm">Plantes ligneuses</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs petites ou cachées" href="https://fleursauvageyonne.github.io/flsv/pftd/LI_plfd.htm">Fleurs très discrètes</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Espèces végétales protégées" href="https://fleursauvageyonne.github.io/flsv/esprot/esprotegees.htm">Espèces protégées</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Sphaignes, hépatiques, prêles, fougères, lycopodes" href="https://fleursauvageyonne.github.io/flsv/plssfl/Liplssfl.htm">Végétaux sans fleurs</a>
                                            </div>
                                            <div class="col">
                                                <div class="dropdown-item mt-2 ps-1 text-truncate fw-bold">Divers</div>
                                                <a class="dropdown-item ps-1 text-truncate" title="Les débuts de l’herborisation dans l’Yonne" href="https://fleursauvageyonne.github.io/flsv/acc/yonne_3.htm">Un peu d'histoire</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Au Jardin botanique de l’Arquebuse à Dijon" href="https://fleursauvageyonne.github.io/flsv/acc/visite.htm">B.. A.. BA botanique</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Le saviez-vous ?" href="https://fleursauvageyonne.github.io/flsv/acc/accueil4.htm">Le saviez-vous ?</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="La fleur du vent - Le Roi Guivarc’h - L’iris de Clovis" href="https://fleursauvageyonne.github.io/flsv/legend/Legd1.htm">Fleurs et contes</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs et abeilles" href="https://fleursauvageyonne.github.io/flsv/apis/abeilles.htm">Fleurs et abeilles</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs et papillons" href="https://fleursauvageyonne.github.io/flsv/apis/papillons.htm">Fleurs et papillons</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Les insectes floricoles" href="https://fleursauvageyonne.github.io/flsv/apis/floricoles.htm">Les insectes floricoles</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Cécidies ou galles" href="https://fleursauvageyonne.github.io/flsv/galles/cecid.htm">Cécidies ou galles</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs et microscope" href="https://fleursauvageyonne.github.io/flsv/micro/mic.htm">Fleurs et microscope</a>
                                                <a class="dropdown-item ps-1 text-truncate" title="Fleurs d’ailleurs" href="https://fleursauvageyonne.github.io/flsv/acc/ailleurs.htm">Fleurs d'ailleurs et FSF</a>
                                                <a class="dropdown-item ps-1 text-truncate" href="https://fleursauvageyonne.github.io/flsv/var/bota.htm">Quelques botanistes</a>
                                                <a class="dropdown-item ps-1 text-truncate" href="https://fleursauvageyonne.github.io/flsv/var/intelligence.htm">Intelligence des plantes</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
`;
    html = html.replace(/\ssrc="(?!https?:|data:|\/)([^"]+)"/gi, function (_, url) {
        return ' src="' + new URL(url, base).href + '"';
    });
    document.write(html);
})();
