// ==UserScript==
// @name         WME Magic Wand
// @name:fr      WME Magic Wand
// @name:de      WME Magic Wand
// @name:es      WME Magic Wand
// @name:it      WME Magic Wand
// @name:pt-BR   WME Magic Wand
// @name:pt      WME Magic Wand
// @name:he      WME Magic Wand
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScyNCcgaGVpZ2h0PScyNCcgdmlld0JveD0nMCAwIDI0IDI0Jz48cGF0aCBkPSdNMy41IDIwLjUgTDE0IDEwJyBzdHJva2U9JyM2MDdkOGInIHN0cm9rZS13aWR0aD0nMi44JyBzdHJva2UtbGluZWNhcD0ncm91bmQnLz48cGF0aCBkPSdNMTcgMi4yIEwxOC4yIDUuMyBMMjEuMyA2LjUgTDE4LjIgNy43IEwxNyAxMC44IEwxNS44IDcuNyBMMTIuNyA2LjUgTDE1LjggNS4zIFonIGZpbGw9JyNmYjhjMDAnLz48cGF0aCBkPSdNNy41IDMgTDguMSA0LjYgTDkuNyA1LjIgTDguMSA1LjggTDcuNSA3LjQgTDYuOSA1LjggTDUuMyA1LjIgTDYuOSA0LjYgWicgZmlsbD0nI2ZiOGMwMCcvPjxwYXRoIGQ9J00yMCAxNC4yIEwyMC41IDE1LjUgTDIxLjggMTYgTDIwLjUgMTYuNSBMMjAgMTcuOCBMMTkuNSAxNi41IEwxOC4yIDE2IEwxOS41IDE1LjUgWicgZmlsbD0nIzYwN2Q4YicvPjwvc3ZnPg==
// @namespace    https://github.com/DrSlump34
// @version      0.99.00
// @description  Last version of this listing: WME Magic Wand now continues as WME MagicWand (version 3) on Greasy Fork listing 6512, by WASD42 and DrSlump34. This version only asks you to install it, then to delete this one.
// @description:fr Dernière version de cette fiche : WME Magic Wand continue sous le nom WME MagicWand (version 3), sur la fiche Greasy Fork 6512, de WASD42 et DrSlump34. Cette version ne fait que vous inviter à l'installer, puis à supprimer celle-ci.
// @description:de Letzte Version dieser Seite: WME Magic Wand wird als WME MagicWand (Version 3) auf der Greasy-Fork-Seite 6512 weitergeführt, von WASD42 und DrSlump34. Diese Version bittet nur darum, es zu installieren und dann diese hier zu löschen.
// @description:es Última versión de esta ficha: WME Magic Wand continúa como WME MagicWand (versión 3) en la ficha 6512 de Greasy Fork, de WASD42 y DrSlump34. Esta versión solo le pide que lo instale y que después borre esta.
// @description:it Ultima versione di questa scheda: WME Magic Wand prosegue come WME MagicWand (versione 3) sulla scheda Greasy Fork 6512, di WASD42 e DrSlump34. Questa versione Le chiede solo di installarlo e poi di eliminare questa.
// @description:pt-BR Última versão desta página: o WME Magic Wand continua como WME MagicWand (versão 3) na página 6512 do Greasy Fork, de WASD42 e DrSlump34. Esta versão só pede que você o instale e depois exclua esta.
// @description:pt Última versão desta página: o WME Magic Wand continua como WME MagicWand (versão 3) na página 6512 do Greasy Fork, de WASD42 e DrSlump34. Esta versão só pede que o instale e depois elimine esta.
// @description:he הגרסה האחרונה של הדף הזה: WME Magic Wand ממשיך בשם WME MagicWand (גרסה 3) בדף 6512 של Greasy Fork, מאת WASD42 ו-DrSlump34. הגרסה הזו רק מבקשת להתקין אותו ואז למחוק אותה.
// @author       DrSlump34
// @copyright    2014-2018 Vadim Istratov (WASD42); 2026 DrSlump34
// @license      MIT
// @homepageURL  https://greasyfork.org/scripts/6512
// @supportURL   https://www.waze.com/discuss/t/script-wme-magic-wand/415877
// @downloadURL  https://update.greasyfork.org/scripts/603149/WME%20Magic%20Wand.user.js
// @updateURL    https://update.greasyfork.org/scripts/603149/WME%20Magic%20Wand.meta.js
// @match        https://www.waze.com/*/editor*
// @match        https://www.waze.com/editor*
// @match        https://beta.waze.com/*/editor*
// @match        https://beta.waze.com/editor*
// @exclude      https://www.waze.com/*user/*editor/*
// @exclude      https://www.waze.com/discuss/*
// @exclude      https://www.waze.com/editor/sdk/*
// @exclude      https://beta.waze.com/*user/*editor/*
// @exclude      https://beta.waze.com/editor/sdk/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

/*  WME Magic Wand 0.99.00 — LAST version of this listing (Greasy Fork 603149).
 *
 *  WME Magic Wand (DrSlump34, 2026) was merged into the original WME MagicWand by WASD42
 *  (https://github.com/WASD42/WME-MagicWand) and continues there, on Greasy Fork listing 6512
 *  (https://greasyfork.org/scripts/6512), from version 3. Tampermonkey cannot move an install from
 *  one listing to another: this version therefore does nothing but ask you to install the new one,
 *  then to delete this one.
 *
 *  It never touches the map, sends nothing and reads nothing over the network (@grant none, no
 *  @connect). It only shows a notice in WME:
 *  - while WME MagicWand 3 is not running: at every WME load, with a link to listing 6512;
 *  - once WME MagicWand 3 is running: once per browser session, asking to delete this old script.
 */
(function () {
    'use strict';
    const URL_NOUVEAU = 'https://greasyfork.org/scripts/6512';
    const ID = 'wmw-coquille';
    const CLE_VU = 'wmw.coquille.vu';

    const TEXTES = {
        en: { titre: 'WME Magic Wand has moved', aInstaller: 'This script now continues as <b>WME MagicWand</b> (version 3), on the listing of its original author, WASD42. This old listing will get no more updates: this version does nothing any more.', etapes: '1. Install WME MagicWand. 2. Then delete this old « WME Magic Wand » in the Tampermonkey dashboard. Your settings and your hourly count are kept.', installer: 'Install WME MagicWand', plusTard: 'Later', dejaTitre: 'WME MagicWand 3 is installed', deja: 'You can delete the old « WME Magic Wand » script: Tampermonkey dashboard › Installed userscripts › WME Magic Wand › Delete. It does nothing any more.', ok: 'OK' },
        fr: { titre: 'WME Magic Wand a déménagé', aInstaller: 'Ce script continue désormais sous le nom <b>WME MagicWand</b> (version 3), sur la fiche de son auteur d’origine, WASD42. Cette ancienne fiche ne recevra plus de mise à jour\u00a0: cette version ne fait plus rien.', etapes: '1. Installez WME MagicWand. 2. Supprimez ensuite l’ancien «\u00a0WME Magic Wand\u00a0» dans le tableau de bord de Tampermonkey. Vos réglages et votre décompte horaire sont conservés.', installer: 'Installer WME MagicWand', plusTard: 'Plus tard', dejaTitre: 'WME MagicWand 3 est installé', deja: 'Vous pouvez supprimer l’ancien script «\u00a0WME Magic Wand\u00a0»\u00a0: tableau de bord de Tampermonkey › Scripts installés › WME Magic Wand › Supprimer. Il ne fait plus rien.', ok: 'OK' },
        de: { titre: 'WME Magic Wand ist umgezogen', aInstaller: 'Dieses Skript wird jetzt als <b>WME MagicWand</b> (Version 3) weitergeführt, auf der Seite seines ursprünglichen Autors WASD42. Diese alte Seite erhält keine Updates mehr: diese Version tut nichts mehr.', etapes: '1. WME MagicWand installieren. 2. Danach das alte „WME Magic Wand“ im Tampermonkey-Dashboard löschen. Ihre Einstellungen und Ihr Stundenzähler bleiben erhalten.', installer: 'WME MagicWand installieren', plusTard: 'Später', dejaTitre: 'WME MagicWand 3 ist installiert', deja: 'Sie können das alte Skript „WME Magic Wand“ löschen: Tampermonkey-Dashboard › Installierte Userscripts › WME Magic Wand › Löschen. Es tut nichts mehr.', ok: 'OK' },
        es: { titre: 'WME Magic Wand se ha mudado', aInstaller: 'Este script continúa ahora como <b>WME MagicWand</b> (versión 3), en la ficha de su autor original, WASD42. Esta ficha antigua no recibirá más actualizaciones: esta versión ya no hace nada.', etapes: '1. Instale WME MagicWand. 2. Después borre el antiguo «WME Magic Wand» en el panel de Tampermonkey. Se conservan sus ajustes y su recuento por hora.', installer: 'Instalar WME MagicWand', plusTard: 'Más tarde', dejaTitre: 'WME MagicWand 3 está instalado', deja: 'Puede borrar el antiguo script «WME Magic Wand»: panel de Tampermonkey › Scripts instalados › WME Magic Wand › Eliminar. Ya no hace nada.', ok: 'OK' },
        it: { titre: 'WME Magic Wand si è trasferito', aInstaller: 'Questo script prosegue ora come <b>WME MagicWand</b> (versione 3), sulla scheda del suo autore originale, WASD42. Questa vecchia scheda non riceverà più aggiornamenti: questa versione non fa più nulla.', etapes: '1. Installi WME MagicWand. 2. Poi elimini il vecchio «WME Magic Wand» nel pannello di Tampermonkey. Le Sue impostazioni e il conteggio orario restano.', installer: 'Installa WME MagicWand', plusTard: 'Più tardi', dejaTitre: 'WME MagicWand 3 è installato', deja: 'Può eliminare il vecchio script «WME Magic Wand»: pannello di Tampermonkey › Script installati › WME Magic Wand › Elimina. Non fa più nulla.', ok: 'OK' },
        'pt-BR': { titre: 'O WME Magic Wand mudou de endereço', aInstaller: 'Este script continua agora como <b>WME MagicWand</b> (versão 3), na página do seu autor original, WASD42. Esta página antiga não receberá mais atualizações: esta versão não faz mais nada.', etapes: '1. Instale o WME MagicWand. 2. Depois exclua o antigo “WME Magic Wand” no painel do Tampermonkey. Suas configurações e sua contagem por hora são mantidas.', installer: 'Instalar o WME MagicWand', plusTard: 'Mais tarde', dejaTitre: 'O WME MagicWand 3 está instalado', deja: 'Você pode excluir o script antigo “WME Magic Wand”: painel do Tampermonkey › Scripts instalados › WME Magic Wand › Excluir. Ele não faz mais nada.', ok: 'OK' },
        pt: { titre: 'O WME Magic Wand mudou de endereço', aInstaller: 'Este script continua agora como <b>WME MagicWand</b> (versão 3), na página do seu autor original, WASD42. Esta página antiga não receberá mais atualizações: esta versão já não faz nada.', etapes: '1. Instale o WME MagicWand. 2. Depois elimine o antigo «WME Magic Wand» no painel do Tampermonkey. As suas definições e a sua contagem horária são mantidas.', installer: 'Instalar o WME MagicWand', plusTard: 'Mais tarde', dejaTitre: 'O WME MagicWand 3 está instalado', deja: 'Pode eliminar o script antigo «WME Magic Wand»: painel do Tampermonkey › Scripts instalados › WME Magic Wand › Eliminar. Já não faz nada.', ok: 'OK' },
        he: { titre: 'WME Magic Wand עבר דירה', aInstaller: 'הסקריפט ממשיך עכשיו בשם <b><bdi>WME MagicWand</bdi></b> (גרסה 3), בדף של המחבר המקורי, <bdi>WASD42</bdi>. הדף הישן הזה לא יקבל עוד עדכונים: הגרסה הזו כבר לא עושה דבר.', etapes: '1. התקינו את <bdi>WME MagicWand</bdi>. 2. אחר כך מחקו את <bdi>WME Magic Wand</bdi> הישן בלוח הבקרה של <bdi>Tampermonkey</bdi>. ההגדרות והספירה השעתית נשמרות.', installer: 'התקנת WME MagicWand', plusTard: 'מאוחר יותר', dejaTitre: 'WME MagicWand 3 מותקן', deja: 'אפשר למחוק את הסקריפט הישן <bdi>WME Magic Wand</bdi>: לוח הבקרה של <bdi>Tampermonkey</bdi> › סקריפטים מותקנים › <bdi>WME Magic Wand</bdi> › מחיקה. הוא כבר לא עושה דבר.', ok: 'אישור' },
    };
    const langue = (() => {
        const l = ((location.pathname.match(/^\/([a-z]{2}(?:-[A-Z]{2})?)\/editor/) || [])[1] || navigator.language || 'en');
        if (/^pt-BR/i.test(l)) return 'pt-BR';
        const c = l.slice(0, 2).toLowerCase();
        return TEXTES[c] ? c : 'en';
    })();
    const T = TEXTES[langue];

    // WME MagicWand 3 tourne-t-il ? Son onglet porte « v3. » ; il pose aussi window.__WMW_LOADED.
    const nouveauActif = () => {
        const sb = document.getElementById('wmw-sidebar');
        return !!(sb && /\bv3\./.test(sb.textContent || ''));
    };

    function afficher(deja) {
        if (document.getElementById(ID)) return;
        const d = document.createElement('div');
        d.id = ID;
        d.setAttribute('role', 'alertdialog');
        d.setAttribute('aria-labelledby', ID + '-titre');
        if (langue === 'he') d.dir = 'rtl';
        // En BAS de l'écran : la bannière de version de WME MagicWand 3 est en haut (top: 56px).
        d.style.cssText = 'position:fixed;bottom:48px;left:50%;transform:translateX(-50%);z-index:100000;width:min(560px,calc(100vw - 32px));box-sizing:border-box;' +
            'padding:14px 18px;border-radius:12px;background:#fff;color:#202124;box-shadow:0 4px 18px rgba(0,0,0,.3);font:14px/1.45 Rubik,"Segoe UI",sans-serif;border-top:4px solid #0099ff';
        const h = document.createElement('div');
        h.id = ID + '-titre';
        h.style.cssText = 'font-weight:600;font-size:15px;margin-bottom:6px';
        h.textContent = '\u{1FA84} ' + (deja ? T.dejaTitre : T.titre);
        d.appendChild(h);
        const p = document.createElement('p');
        p.style.margin = '0 0 6px';
        if (deja) p.textContent = T.deja; else p.innerHTML = T.aInstaller; // textes constants du script
        d.appendChild(p);
        if (!deja) {
            const e = document.createElement('p');
            e.style.margin = '0';
            e.innerHTML = T.etapes;
            d.appendChild(e);
        }
        const pied = document.createElement('div');
        pied.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:12px';
        const fermer = () => { try { sessionStorage.setItem(CLE_VU, '1'); } catch (e) { } d.remove(); };
        const sec = document.createElement('button');
        sec.type = 'button';
        sec.textContent = deja ? T.ok : T.plusTard;
        sec.style.cssText = 'padding:6px 16px;border-radius:50px;border:1px solid #0099ff;background:#fff;color:#0075c4;font:inherit;cursor:pointer';
        sec.onclick = deja ? fermer : () => d.remove();
        if (!deja) {
            const a = document.createElement('a');
            a.href = URL_NOUVEAU; a.target = '_blank'; a.rel = 'noopener';
            a.textContent = T.installer + ' \u2197';
            a.style.cssText = 'display:inline-block;padding:6px 16px;border-radius:50px;background:#0099ff;color:#fff;text-decoration:none;font-weight:600';
            pied.appendChild(sec);
            pied.appendChild(a);
        } else {
            sec.style.cssText = 'padding:6px 16px;border-radius:50px;border:none;background:#0099ff;color:#fff;font:inherit;font-weight:600;cursor:pointer';
            pied.appendChild(sec);
        }
        d.appendChild(pied);
        d.addEventListener('keydown', ev => { if (ev.key === 'Escape') { ev.preventDefault(); (deja ? fermer : () => d.remove())(); } });
        (document.body || document.documentElement).appendChild(d);
    }

    // On laisse à WME et à WME MagicWand 3 le temps de démarrer (jusqu'à 30 s), puis on décide.
    let essais = 0;
    const minuterie = setInterval(() => {
        essais++;
        if (nouveauActif()) {
            clearInterval(minuterie);
            let vu = false;
            try { vu = sessionStorage.getItem(CLE_VU) === '1'; } catch (e) { }
            if (!vu) afficher(true);
        } else if (essais >= 30) {
            clearInterval(minuterie);
            afficher(false);
        }
    }, 1000);
})();
