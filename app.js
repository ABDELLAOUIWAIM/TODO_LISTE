const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

// --- 1. CONFIGURATION & MIDDLEWARES (TOUJOURS EN HAUT) ---
app.set('view engine', 'ejs');
// Pour les formulaires HTML (EJS)
app.use(express.urlencoded({ extended: true }));
// Pour les requêtes JSON (Postman/API)
app.use(express.json());

const DATA_FILE = './data.json';
const CATEGORIES = {
    'Travail': 'primary',
    'Personnel': 'info',
    'Urgent': 'danger',
    'Loisirs': 'success',
    'Divers': 'secondary'
};

// --- 2. FONCTIONS UTILITAIRES ---
const getTasks = () => {
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8') || '[]');
};
const saveTasks = (tasks) => fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));

// Fonction pour générer le prochain ID propre (utilisée partout désormais)
const getNextId = (tasks) => tasks.reduce((max, t) => (t.id > max ? t.id : max), 0) + 1;

// --- 3. ROUTES WEB (EJS) ---

app.get('/', (req, res) => {
    let tasks = getTasks();
    const { search, category, date } = req.query;

    // Filtrage
    if (search) tasks = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    if (category && category !== 'Toutes') tasks = tasks.filter(t => t.category === category);
    if (date) tasks = tasks.filter(t => t.dueDate === date);

    // Optionnel : Trier automatiquement par date de façon permanente
    tasks.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
    });

    res.render('index', { 
        tasks, 
        categories: CATEGORIES, 
        currentSearch: search || '', 
        currentCategory: category || 'Toutes',
        currentDate: date || ''
    });
});

app.post('/add', (req, res) => {
    const tasks = getTasks();
    tasks.push({
        id: getNextId(tasks), // Utilisation de l'id incrémenté ici aussi
        title: req.body.newTask,
        category: req.body.category,
        dueDate: req.body.dueDate || null,
        completed: false
    });
    saveTasks(tasks);
    res.redirect('/');
});

app.post('/edit/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { updatedTitle, updatedDate, updatedCategory } = req.body;
    let tasks = getTasks();
    tasks = tasks.map(t => t.id === id ? { ...t, title: updatedTitle, category: updatedCategory, dueDate: updatedDate || t.dueDate } : t);
    saveTasks(tasks);
    res.redirect('/');
});

app.post('/toggle/:id', (req, res) => {
    let tasks = getTasks();
    tasks = tasks.map(t => t.id == req.params.id ? { ...t, completed: !t.completed } : t);
    saveTasks(tasks);
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    let tasks = getTasks().filter(t => t.id != req.params.id);
    saveTasks(tasks);
    res.redirect('/');
});

// --- 4. ROUTES API RESTFUL (Postman) ---

app.get('/api/tasks', (req, res) => {
    res.json(getTasks());
});

app.post('/api/tasks', (req, res) => {
    const tasks = getTasks();
    const { title, category, dueDate } = req.body;
    if (!title) return res.status(400).json({ error: "Titre requis" });

    const newTask = { id: getNextId(tasks), title, category: category || 'Divers', dueDate: dueDate || null, completed: false };
    tasks.push(newTask);
    saveTasks(tasks);
    res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let tasks = getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return res.status(404).json({ error: "Tâche non trouvée" });

    tasks[index] = { ...tasks[index], ...req.body };
    saveTasks(tasks);
    res.json(tasks[index]);
});

app.delete('/api/tasks/:id', (req, res) => {
    let tasks = getTasks();
    const filtered = tasks.filter(t => t.id != req.params.id);
    if (tasks.length === filtered.length) return res.status(404).json({ error: "Tâche non trouvée" });
    saveTasks(filtered);
    res.json({ message: "Supprimée" });
});

// Routes par Date (API)
app.put('/api/tasks/by-date/:date', (req, res) => { /* Ton code est bon ici */ });
app.delete('/api/tasks/by-date/:date', (req, res) => { /* Ton code est bon ici */ });

app.listen(PORT, () => console.log(`Serveur prêt sur http://localhost:${PORT}`));