// Page /seance/4x4/ : cotations d'après le bloc max, et grille des seize blocs (gardée sur l'appareil, jamais envoyée).
import { shiftGrade } from './lib/grades.js';

const ecart = (g, a, b) => { const x = shiftGrade(g, a, 'bloc'), y = shiftGrade(g, b, 'bloc'); return x === y ? x : x + ' à ' + y; };
const poser = (k, t) => document.querySelectorAll('[data-r="' + k + '"]').forEach(el => { el.textContent = t; });
const niveau = document.querySelector('[data-seance]');
const calcul = () => { const g = niveau.querySelector('input:checked').value; poser('seance', ecart(g, -3, -2)); poser('ech', ecart(g, -5, -3)); };
niveau.addEventListener('change', calcul);
calcul();
addEventListener('pageshow', calcul); // au retour en arrière, le navigateur remet le choix coché après ce script, sans événement change

const CLE = 'alipto-seance-4x4', ETATS = ['pas encore fait', 'réussi', 'chute'];
const zone = document.querySelector('[data-seance-grille]'), cases = [...zone.querySelectorAll('[data-s]')], bilan = zone.querySelector('[role="status"]');
const lire = () => { try { const v = JSON.parse(localStorage.getItem(CLE)); if (Array.isArray(v) && v.length === 16 && v.every(x => ETATS[x])) return v; } catch (_) {} return Array(16).fill(0); };
let etat = lire(), touche = null;
const nom = i => 'Série ' + cases[i].dataset.s + ', bloc ' + (i % 4 + 1) + ' : ' + ETATS[etat[i]];

export function conseil(e) {
  const faits = e.filter(Boolean).length, tombe = e.filter(x => x === 2).length, tot = e.slice(0, 8).filter(x => x === 2).length;
  if (faits < 16) return faits ? faits + ' / 16 blocs notés.' : 'Ton bilan s’affiche quand les seize cases sont remplies.';
  const debut = (16 - tombe) + ' / 16 réussis. ';
  if (tot > 1 || tombe > 2) return debut + 'Trop de chutes : prends un niveau en dessous la prochaine fois.';
  if (tombe) return debut + 'C’est la bonne difficulté : refais la même.';
  return debut + 'Si la dernière série était dure, refais la même. Sinon, remplace un ou deux blocs par des plus durs.';
}
function afficher() {
  cases.forEach((c, i) => { c.dataset.e = etat[i]; c.setAttribute('aria-label', nom(i)); });
  bilan.textContent = (touche == null ? '' : nom(touche) + '. ') + conseil(etat); // la case touchée est dite aux lecteurs d'écran
}
function garder(i) { touche = etat.every(Boolean) ? null : i; try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (_) {} afficher(); }
cases.forEach((c, i) => c.addEventListener('click', () => { etat[i] = (etat[i] + 1) % 3; garder(i); }));
zone.querySelector('[data-vider]').addEventListener('click', () => { etat = Array(16).fill(0); garder(null); });
afficher();
