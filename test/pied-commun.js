/* Pied de page commun à toutes les pages.
   Modifiez le HTML ci-dessous, entre les accents graves.
   Le même pied de page est alors repris sur toutes les pages. */
(function () {
    var base = new URL('./', document.currentScript.src);
    var html = `
<footer class="bg-footer footer-wrapper pt-3 pb-5 text-white">
        <div class="container">
            <div class="card-columns columns-lg-4  px-3 py-3">
                <div class="card bg-transparent border-0">
                    <!-- <div class="primary text-primary fw-bold">titre sup</div> -->
                    <div class="d-block fw-bold">Fleurs classées</div>
                    <a class="d-block" title="Noms latins" href="https://fleursauvageyonne.github.io/flsv/noms/noms1.htm">Noms latins </a>
                    <a class="d-block" title="Noms français et vernaculaires" href="https://fleursauvageyonne.github.io/flsv/noms/noms2.htm">Noms français</a>
                    <a class="d-block" title="Familles botaniques" href="https://fleursauvageyonne.github.io/flsv/fambot/famlist.htm">Familles</a>
                    <a class="d-block" title="Fleurs des champs, des prés et des prairies" href="https://fleursauvageyonne.github.io/flsv/var/LIchpr.htm">Fleurs des champs, des prés et des prairies</a>
                    <a class="d-block" title="Plantes aquatiques" href="https://fleursauvageyonne.github.io/flsv/var/LFaquahydro.htm">Végétaux aquatiques</a>
                    <a class="d-block" title="Végétaux toxiques et mortels" href="https://fleursauvageyonne.github.io/flsv/var/LFtx.htm">Végétaux toxiques</a>
                    <a class="d-block" title="Orchidaceae" href="https://fleursauvageyonne.github.io/flsv/orchid/Liorchid.htm">Orchidées</a>
                    <a class="d-block" title="Holo- ou hémiparasites" href="https://fleursauvageyonne.github.io/flsv/orob/oroblist.htm">Orobanchaceae</a>
                    <a class="d-block" title="Les laiches" href="https://fleursauvageyonne.github.io/flsv/carex/licrx.htm">Carex (un genre)</a>
                    <a class="d-block" title="Les graminées" href="https://fleursauvageyonne.github.io/flsv/poac/Lipoac.htm">Poaceae (une famille)</a>
                    <a class="d-block" title="Arbres, arbustes, arbrisseaux..." href="https://fleursauvageyonne.github.io/flsv/arbres/LArbres.htm">Plantes ligneuses</a>
                    <a class="d-block" title="Fleurs petites ou cachées" href="https://fleursauvageyonne.github.io/flsv/pftd/LI_plfd.htm">Fleurs très discrètes</a>
                    <a class="d-block" title="Espèces végétales protégées" href="https://fleursauvageyonne.github.io/flsv/esprot/esprotegees.htm">Espèces protégées</a>
                    <a class="d-block" title="Sphaignes, hépatiques, prêles, fougères, lycopodes" href="https://fleursauvageyonne.github.io/flsv/plssfl/Liplssfl.htm">Végétaux sans fleurs</a>
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block fw-bold">Couleurs</div>
                    <a class="d-block" href="">Couleurs approximatives</a>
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
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block  fw-bold">A propos</div>
                    <a class="d-block" title="Remerciements" href="https://fleursauvageyonne.github.io/flsv/acc/merci.htm">Remerciements</a>
                    <a class="d-block" title="Liens internet" href="https://fleursauvageyonne.github.io/flsv/acc/liens.htm">Liens</a>
                    <a class="d-block" title="Crédits photos" href="https://fleursauvageyonne.github.io/flsv/acc/crphot.htm">Crédits photos</a>
                    <a class="d-block" title="Utilisation des cookies" href="https://fleursauvageyonne.github.io/flsv/acc/cookies.htm">Cookies et RGPD</a>
                    <a class="d-block" href="https://fleursauvageyonne.github.io/flsv/acc/accueil2.htm">Mode d'emploi</a>
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block fw-bold">Nouvelles</div>
                    <a class="d-block" href="https://fleursauvageyonne.github.io/flsv/acc/accueil1.htm">Notre actualité</a>
                    <a class="d-block" title="Présentation d’un département bourguignon" href="https://fleursauvageyonne.github.io/flsv/acc/yonne_1.htm">L'Yonne</a>
                    <a class="d-block" title="Météo en Bourgogne" href="http://www.meteofrance.com/previsions-meteo-france/bourgogne-franche-comte/regin08">Météo en Bourgogne</a>
                    <a class="d-block" title="Météo dans l’Yonne" href="http://www.meteofrance.com/previsions-meteo-france/yonne/89">Météo dans l’Yonne</a>
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block fw-bold">Bibliographies</div>
                    <a class="d-block" title="Ouvrages consultés" href="https://fleursauvageyonne.github.io/flsv/acc/biblio.htm">pour les grands</a>
                    <a class="d-block" title="Ouvrages consultés pour les enfants" href="https://fleursauvageyonne.github.io/flsv/acc/biblio2.htm">pour les petits</a>
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block fw-bold">Vocabulaire</div>
                    <a class="d-block" title="Glossaire des termes botaniques" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi1.htm">Glossaire</a>
                    <a class="d-block" title="Mots latins" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi5.htm">Mots latins</a>
                    <a class="d-block" title="Couleurs latines" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi4.htm">Couleurs latines</a>
                    <a class="d-block" title="Nommer les végétaux" href="https://fleursauvageyonne.github.io/flsv/noms/codenomen.htm">Nommer les végétaux</a>
                    <a class="d-block" title="Un aperçu de l’observation des feuilles" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi3.htm">Les feuilles</a>
                    <a class="d-block" title="Types d’inflorescences" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi2.htm">Les inflorescences</a>
                    <a class="d-block" title="Dissémination végétale" href="https://fleursauvageyonne.github.io/flsv/Lex/Lexi6.htm">Les ...chories</a>
                </div>
                <div class="card bg-transparent border-0">
                    <div class="d-block fw-bold">Divers</div>
                    <a class="d-block" title="Les débuts de l’herborisation dans l’Yonne" href="https://fleursauvageyonne.github.io/flsv/acc/yonne_3.htm">Un peu d'histoire</a>
                    <a class="d-block" title="Au Jardin botanique de l’Arquebuse à Dijon" href="https://fleursauvageyonne.github.io/flsv/acc/visite.htm">B.. A.. BA botanique</a>
                    <a class="d-block" title="Le saviez-vous ?" href="https://fleursauvageyonne.github.io/flsv/acc/accueil4.htm">Le saviez-vous ?</a>
                    <a class="d-block" title="La fleur du vent - Le Roi Guivarc’h - L’iris de Clovis" href="https://fleursauvageyonne.github.io/flsv/legend/Legd1.htm">Fleurs et contes</a>
                    <a class="d-block" title="Fleurs et abeilles" href="https://fleursauvageyonne.github.io/flsv/apis/abeilles.htm">Fleurs et abeilles</a>
                    <a class="d-block" title="Fleurs et papillons" href="https://fleursauvageyonne.github.io/flsv/apis/papillons.htm">Fleurs et papillons</a>
                    <a class="d-block" title="Les insectes floricoles" href="https://fleursauvageyonne.github.io/flsv/apis/floricoles.htm">Les insectes floricoles</a>
                    <a class="d-block" title="Cécidies ou galles" href="https://fleursauvageyonne.github.io/flsv/galles/cecid.htm">Cécidies ou galles</a>
                    <a class="d-block" title="Fleurs et microscope" href="https://fleursauvageyonne.github.io/flsv/micro/mic.htm">Fleurs et microscope</a>
                    <a class="d-block" title="Fleurs d’ailleurs" href="https://fleursauvageyonne.github.io/flsv/acc/ailleurs.htm">Fleurs d'ailleurs et FSF</a>
                    <a class="d-block" href="https://fleursauvageyonne.github.io/flsv/var/bota.htm">Quelques botanistes</a>
                    <a class="d-block" href="https://fleursauvageyonne.github.io/flsv/var/intelligence.htm">Intelligence des plantes</a>
                </div>
            </div>
        </div>
        <div class="align-items-center justify-content-center w-100 pt-4 d-md-flex">
            <div class="me-3"><span class="badge text-bg-info"> Mise à jour :&nbsp;mars 2020</span></div>
            <div class="me-3"><img alt="" src="images/copyleft-blanc.svg" width="16" height="16">&nbsp;2005 à 2020&nbsp;&nbsp;</div>
            <div class="me-3"><a title="page d’accueil en ligne" href="https://fleursauvageyonne.github.io/">fleursauvageyonne</a></div>
        </div>
    </footer>
`;
    html = html.replace(/\ssrc="(?!https?:|data:|\/)([^"]+)"/gi, function (_, url) {
        return ' src="' + new URL(url, base).href + '"';
    });
    document.write(html);
})();
