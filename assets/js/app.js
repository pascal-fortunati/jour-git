const DATA = [
    {cmd:'git help', desc:'Afficher l\'aide générale ou d\'une commande (ex: git help status).', level:'basic'},
    {cmd:'git config --global user.name "Nom"', desc:'Définir le nom d\'auteur par défaut.', level:'basic'},
    {cmd:'git config --global user.email "email@exemple.com"', desc:'Définir l\'email d\'auteur par défaut.', level:'basic'},
    {cmd:'git config --list', desc:'Lister la configuration effective.', level:'basic'},
    {cmd:'git init', desc:'Initialiser un nouveau dépôt Git dans le dossier courant.', level:'basic'},
    {cmd:'git clone <url>', desc:'Cloner un dépôt distant (HTTP(S) ou SSH).', level:'basic'},
    {cmd:'git status', desc:'Voir l\'état du dépôt (modifications, zone d\'index, etc.).', level:'basic'},
    {cmd:'git add <fichier|dossier>', desc:'Ajouter des fichiers à l\'index (staging).', level:'basic'},
    {cmd:'git add -p', desc:'Ajouter interactivement par hunk.', level:'intermediate'},
    {cmd:'git rm <fichier>', desc:'Supprimer un fichier suivi par Git.', level:'basic'},
    {cmd:'git mv <src> <dst>', desc:'Renommer/déplacer un fichier suivi.', level:'basic'},
    {cmd:'git commit -m "message"', desc:'Valider l\'index avec un message.', level:'basic'},
    {cmd:'git commit --amend', desc:'Modifier le dernier commit (message et/ou contenu).', level:'intermediate'},
    {cmd:'git log --oneline --graph --decorate --all', desc:'Historique compact en graphe.', level:'intermediate'},
    {cmd:'git show <réf>', desc:'Afficher le contenu d\'un objet (commit, tag, etc.).', level:'intermediate'},
    {cmd:'git diff', desc:'Diff entre le répertoire de travail et l\'index.', level:'basic'},
    {cmd:'git diff --staged', desc:'Diff entre l\'index et le dernier commit.', level:'basic'},
    {cmd:'git branch', desc:'Lister les branches locales.', level:'basic'},
    {cmd:'git branch -a', desc:'Lister locales + distantes.', level:'basic'},
    {cmd:'git branch <nom>', desc:'Créer une nouvelle branche.', level:'basic'},
    {cmd:'git branch -d <nom>', desc:'Supprimer une branche fusionnée.', level:'intermediate'},
    {cmd:'git branch -D <nom>', desc:'Supprimer une branche (forcé).', level:'advanced'},
    {cmd:'git checkout <réf|fichier>', desc:'Basculer sur une réf OU restaurer un fichier.', level:'intermediate'},
    {cmd:'git switch <branche>', desc:'Changer de branche (porcelain moderne).', level:'basic'},
    {cmd:'git switch -c <branche>', desc:'Créer puis basculer sur la branche.', level:'basic'},
    {cmd:'git restore <fichier>', desc:'Restaurer depuis HEAD (annuler modifs locales).', level:'basic'},
    {cmd:'git restore --staged <fichier>', desc:'Retirer de l\'index (unstage).', level:'basic'},
    {cmd:'git remote -v', desc:'Lister les dépôts distants configurés.', level:'basic'},
    {cmd:'git remote add origin <url>', desc:'Ajouter un remote nommé origin.', level:'basic'},
    {cmd:'git remote remove <nom>', desc:'Supprimer un remote.', level:'intermediate'},
    {cmd:'git remote set-url <nom> <url>', desc:'Changer l\'URL d\'un remote.', level:'intermediate'},
    {cmd:'git fetch', desc:'Récupérer les nouvelles références sans fusionner.', level:'basic'},
    {cmd:'git pull', desc:'Récupérer puis fusionner (fetch + merge).', level:'basic'},
    {cmd:'git pull --rebase', desc:'Récupérer puis rebaser vos commits.', level:'intermediate'},
    {cmd:'git push', desc:'Pousser la branche courante vers son remote suivi.', level:'basic'},
    {cmd:'git push -u origin <branche>', desc:'Pousser et définir la branche de suivi.', level:'basic'},
    {cmd:'git push --force-with-lease', desc:'Forcer le push en sécurité (recommandé).', level:'advanced'},
    {cmd:'git merge <branche>', desc:'Fusionner une branche dans la branche courante.', level:'basic'},
    {cmd:'git rebase <branche|réf>', desc:'Rejouer vos commits au-dessus d\'une base.', level:'advanced'},
    {cmd:'git rebase -i <réf>', desc:'Rebase interactif (squash, reword, etc.).', level:'advanced'},
    {cmd:'git cherry-pick <réf>', desc:'Appliquer un commit spécifique sur la branche courante.', level:'intermediate'},
    {cmd:'git revert <réf>', desc:'Créer un commit qui annule un commit existant.', level:'intermediate'},
    {cmd:'git reset --soft <réf>', desc:'Déplacer HEAD (conserve index + worktree).', level:'advanced'},
    {cmd:'git reset --mixed <réf>', desc:'Déplacer HEAD (reset index).', level:'advanced'},
    {cmd:'git reset --hard <réf>', desc:'Réinitialiser HEAD, index et fichiers (destructif).', level:'advanced'},
    {cmd:'git reflog', desc:'Historique des déplacements de HEAD (secours).', level:'advanced'},
    {cmd:'git stash push -m "msg"', desc:'Sauvegarder les modifs locales de façon temporaire.', level:'intermediate'},
    {cmd:'git stash list', desc:'Lister les stashs.', level:'intermediate'},
    {cmd:'git stash pop', desc:'Récupérer et supprimer le dernier stash.', level:'intermediate'},
    {cmd:'git stash apply stash@{n}', desc:'Appliquer un stash spécifique (sans le supprimer).', level:'advanced'},
    {cmd:'git stash drop stash@{n}', desc:'Supprimer un stash précis.', level:'advanced'},
    {cmd:'git stash clear', desc:'Supprimer tous les stashs.', level:'advanced'},
    {cmd:'git tag', desc:'Lister les tags.', level:'basic'},
    {cmd:'git tag <vX.Y.Z>', desc:'Créer un tag léger.', level:'intermediate'},
    {cmd:'git tag -a <vX.Y.Z> -m "msg"', desc:'Créer un tag annoté.', level:'intermediate'},
    {cmd:'git push --tags', desc:'Pousser tous les tags.', level:'intermediate'},
    {cmd:'git push origin <tag>', desc:'Pousser un tag spécifique.', level:'intermediate'},
    {cmd:'git tag -d <tag>', desc:'Supprimer un tag local.', level:'advanced'},
    {cmd:'git blame <fichier>', desc:'Afficher l\'auteur et le commit de chaque ligne.', level:'intermediate'},
    {cmd:'git grep "mot"', desc:'Rechercher un motif dans l\'historique du repo.', level:'advanced'},
    {cmd:'git shortlog -sn', desc:'Classement des contributeurs (nb de commits).', level:'advanced'},
    {cmd:'git describe --tags', desc:'Décrire la version la plus proche (tag).', level:'advanced'},
    {cmd:'git clean -fd', desc:'Supprimer fichiers non suivis (destructif).', level:'advanced'},
    {cmd:'git gc', desc:'Garbage collector (optimisation du dépôt).', level:'advanced'},
    {cmd:'git fsck', desc:'Vérifier l\'intégrité du dépôt.', level:'advanced'}
];

const tbody = document.getElementById('rows');
const empty = document.getElementById('empty');
const searchInput = document.getElementById('q');
const advancedCheckbox = document.getElementById('showAdvanced');

function levelOK(level) {
    if (advancedCheckbox.checked) return true;
    return level === 'basic' || level === 'intermediate';
}

function levelLabel(level) {
    const labels = {
    'basic': 'Basique',
    'intermediate': 'Intermédiaire', 
    'advanced': 'Avancé',
    'plumbing': 'Plumbing'
    };
    return labels[level] || level;
}

async function copyText(text) {
    try {
    await navigator.clipboard.writeText(text);
    } catch (e) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    }
}

function showFeedback(element) {
    element.classList.add('feedback');
    setTimeout(() => element.classList.remove('feedback'), 600);
}

function render() {
    const term = searchInput.value.trim().toLowerCase();
    tbody.innerHTML = '';
    
    const filtered = DATA.filter(item => {
    if (!levelOK(item.level)) return false;
    if (!term) return true;
    return item.cmd.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term);
    });

    empty.classList.toggle('hidden', filtered.length > 0);

    filtered.forEach(item => {
    const tr = document.createElement('tr');
    tr.title = 'Alt+clic pour copier la commande';
    
    const tdCmd = document.createElement('td');
    tdCmd.className = 'cmd';

    const codeEl = document.createElement('code');
    codeEl.textContent = item.cmd;

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy';
    copyBtn.innerHTML = '<span>📋</span><span>Copier</span>';
    copyBtn.onclick = (e) => {
        e.stopPropagation();
        copyText(item.cmd);
        showFeedback(tr);
    };

    const pill = document.createElement('span');
    pill.className = 'pill';
    pill.textContent = levelLabel(item.level);

    tdCmd.append(codeEl, copyBtn, pill);

    const tdDesc = document.createElement('td');
    tdDesc.textContent = item.desc;

    tr.append(tdCmd, tdDesc);
    
    tr.onclick = (e) => {
        if (e.altKey) {
        copyText(item.cmd);
        showFeedback(tr);
        }
    };

    tbody.appendChild(tr);
    });
}

// Event listeners
searchInput.oninput = render;
advancedCheckbox.onchange = render;

// Keyboard shortcut
document.onkeydown = (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
    }
};

// Initial render
render();