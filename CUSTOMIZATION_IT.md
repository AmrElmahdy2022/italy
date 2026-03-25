# 📝 Guida alla Personalizzazione e Modifica

## 🖼️ Come Sostituire le Immagini

### 1. Immagine della sezione "Chi Siamo"

Cerca in `index.html`:

```html
<img src="data:image/svg+xml,%3Csvg..." alt="Chi siamo" />
```

Sostituisci con:

```html
<img src="percorso/alla/tua-immagine.jpg" alt="Chi siamo" />
```

### 2. Immagini dei Progetti

Ci sono 3 immagini di progetti. Sostituisci ognuna:

```html
<!-- Progetto 1 -->
<img src="percorso/al/progetto1.jpg" alt="Progetto 1" />

<!-- Progetto 2 -->
<img src="percorso/al/progetto2.jpg" alt="Progetto 2" />

<!-- Progetto 3 -->
<img src="percorso/al/progetto3.jpg" alt="Progetto 3" />
```

---

## 🎨 Come Cambiare i Colori

Apri il file `styles.css` e cerca la sezione `:root`:

```css
:root {
  --primary-color: #1e7c3c; /* Verde primario */
  --secondary-color: #2d9d4d; /* Verde secondario */
  --accent-color: #d4af37; /* Oro */
  --dark-color: #0d3b20; /* Nero scuro */
  --light-color: #f5f5f5; /* Grigio chiaro */
  --text-color: #333333; /* Colore testo */
  --border-color: #e0e0e0; /* Colore bordi */
}
```

### Esempi di Cambio Colori:

**Blu:**

```css
--primary-color: #1e5a96;
--secondary-color: #2b7fbb;
--accent-color: #00d4ff;
```

**Arancione:**

```css
--primary-color: #d97706;
--secondary-color: #f59e0b;
--accent-color: #fbbf24;
```

**Rosso:**

```css
--primary-color: #dc2626;
--secondary-color: #ef4444;
--accent-color: #fca5a5;
```

---

## ✏️ Come Aggiornare i Testi

### 1. Nome Azienda

Cerca:

```html
<span class="company-name">Impresa Idealì Gloria</span>
```

### 2. Titoli Sezioni

```html
<h1 class="fade-in-down">Lavori di Costruzione Lussuosi</h1>
<h2 class="section-title">Chi Siamo</h2>
```

### 3. Testi Servizi

```html
<div class="service-card">
  <h3>Nome Servizio</h3>
  <p>Descrizione servizio qui</p>
</div>
```

### 4. Dati di Contatto

```html
<div class="info-item">
  <h4>Telefono</h4>
  <p>+39 123 456 7890</p>
  <!-- Modifica qui -->
</div>
```

---

## 🔧 Come Aggiungere Nuovi Servizi

Aggiungi una nuova scheda di servizio nella sezione servizi:

```html
<div class="service-card">
  <div class="service-icon">
    <i class="fas fa-[icon-name]"></i>
  </div>
  <h3>Nome del Nuovo Servizio</h3>
  <p>Descrizione del nuovo servizio qui</p>
</div>
```

### Icone Disponibili:

- `fa-home` - casa
- `fa-building` - edificio
- `fa-tools` - attrezzi
- `fa-ruler-combined` - righello
- `fa-paint-brush` - pennello
- `fa-leaf` - foglia
- [Lista completa su Font Awesome](https://fontawesome.com/icons)

---

## 🏗️ Come Aggiungere un Nuovo Progetto

Aggiungi una nuova scheda di progetto nella sezione progetti:

```html
<div class="project-card">
  <div class="project-image">
    <img src="percorso/al/progetto.jpg" alt="Nome Progetto" />
  </div>
  <div class="project-overlay">
    <h3>Nome Progetto</h3>
    <p>Descrizione breve del progetto</p>
  </div>
</div>
```

---

## 📊 Come Aggiornare le Statistiche

Cerca:

```html
<div class="stat-item">
  <h3 class="stat-number" data-target="200">0</h3>
  <p>Progetti Completati</p>
</div>
```

Modifica il valore `data-target` al numero desiderato.

---

## 📞 Come Aggiornare i Dati di Contatto

### Telefono:

```html
<p>+39 (il tuo numero)</p>
```

### Email:

```html
<p>tua-email@azienda.com</p>
```

### Indirizzo:

```html
<p>Nome strada e numero, Città, Nazione</p>
```

### Link Social Media:

```html
<a href="https://facebook.com/tua-pagina"><i class="fab fa-facebook"></i></a>
<a href="https://twitter.com/tuo-profilo"><i class="fab fa-twitter"></i></a>
<a href="https://instagram.com/tuo-profilo"><i class="fab fa-instagram"></i></a>
<a href="https://linkedin.com/company/tua-azienda"
  ><i class="fab fa-linkedin"></i
></a>
```

---

## 🎯 Personalizzare gli Effetti

### Cambiare la Velocità delle Animazioni

In `styles.css`, cerca:

```css
--transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

Modifica `0.4s` a:

- `0.2s` - più veloce
- `0.8s` - più lento

### Cambiare la Durata delle Animazioni

In `styles.css`, cerca `@keyframes` e modifica `duration`:

```css
@keyframes fadeInDown {
  animation-duration: 0.8s; /* Modifica questo */
}
```

---

## 🔐 Consigli di Sicurezza e Miglioramenti

### 1. Validazione del Modulo di Contatto

Usa un servizio come:

- Formspree
- EmailJS
- Qualsiasi servizio di elaborazione moduli

### 2. Miglioramento SEO

Aggiungi in `<head>`:

```html
<meta name="description" content="Descrizione azienda" />
<meta name="keywords" content="costruzioni, edilizia, Italia" />
<meta name="author" content="Impresa Idealì Gloria" />
```

### 3. Prestazioni

- Comprimi le immagini (usa TinyPNG)
- Riduci dimensioni CSS e JavaScript
- Usa CDN per gli elementi statici

---

## 📱 Test di Responsiveness

### Metodi:

1. Apri il browser e premi `F12`
2. Clicca su "Toggle device toolbar"
3. Testa i diversi formati:
   - Mobile: 320px - 480px
   - Tablet: 481px - 768px
   - Desktop: 769px+

---

## 🚀 Deployment del Sito

### Servizi di Hosting:

1. **Netlify** - semplice, veloce e gratuito
2. **Vercel** - specializzato nel web
3. **GitHub Pages** - se hai un account GitHub
4. **Hostinger** - hosting a pagamento affidabile
5. **Bluehost** - setup rapido e supporto italiano

### Passaggi Generali:

1. Carica i tre file (HTML, CSS, JS)
2. Assicurati che le immagini siano caricate correttamente
3. Testa tutti i link
4. Testa su dispositivi diversi

---

## 🐛 Risoluzione Problemi Comuni

### Problema: Le immagini non vengono visualizzate

**Soluzione:**

- Verifica che il percorso sia corretto
- Assicurati che l'estensione del file sia corretta (jpg, png, svg)
- Assicurati che il nome del file non abbia spazi

### Problema: Gli effetti non funzionano

**Soluzione:**

- Controlla che `styles.css` sia caricato
- Controlla che JavaScript sia collegato
- Nel computer, inizia "F12" e controlla gli errori

### Problema: Il modulo non invia

**Soluzione:**

- Assicurati di essere connesso a un server di elaborazione moduli
- Controlla la console per gli errori
- Usa un servizio come Formspree

---

## 💡 Idee per il Futuro

- [ ] Aggiungi form di prenotazione consultazione
- [ ] Galleria fotografica di grandi dimensioni
- [ ] Video dei progetti
- [ ] Sistema di valutazione clienti
- [ ] Blog interno
- [ ] Form per iscriversi alla newsletter
- [ ] Mappa interattiva
- [ ] Chat dal vivo

---

**Consulta questo file quando hai bisogno!** 📚
