# PMGR Lex — copia statica legacy

Copia statica del sito senza PHP. Carica il contenuto di questa cartella nella document root del dominio `pmgrlex.com`; l’`.htaccess` presume che la cartella sia la root pubblica del sito e che Apache abbia `mod_rewrite` abilitato.

Le pagine sono raggiungibili con URL pulite (`/contatti`, `/en/contacts`); le vecchie URL `.php` e `.html` ricevono redirect 301. Le pagine contatti usano lo stesso iframe Google Maps di `/porting`, senza Maps JavaScript API o chiave. La mappa richiede una connessione Internet.

`robots.txt` e `sitemap.xml` sono pronti per il dominio canonico HTTPS senza `www`. Per un’anteprima locale, aprendo i file direttamente non si applicano le regole `.htaccess`; serve un ambiente Apache con `mod_rewrite` per provare anche gli URL puliti.

## Manutenzione tecnica

Gli stili ripetuti sono in `css/shared-site.css`; gli stili delle due pagine Attività sono in `css/activity.css`. Bootstrap CSS resta locale perché fornisce griglia e navigazione. Il sito non carica jQuery né Bootstrap JavaScript: menu e slideshow usano `js/legacy.js`.

Le immagini attive sono rimaste nei formati e nella qualità originali. La pulizia ha rimosso solo file non referenziati (ritratti non più in uso e immagini obsolete). Libre Baskerville è ancora servito da Google Fonts; Proxima Nova è locale. Google Maps è un iframe online e richiede Internet.

