const auth = {
    // Chaves para localStorage
    storageKey: 'studyzen_users',
    currentUserKey: 'studyzen_current_user',
    
    //usuário padrão
    init: function() {
        if (!localStorage.getItem(this.storageKey)) {
            const defaultUsers = [
                {
                    id: 1,
                    name: 'Usuário Demo',
                    email: 'demo@email.com',
                    password: '123456',
                    birthdate: '2000-01-01',
                    createdAt: new Date().toISOString(),
                    progress: {
                        pontos: 0,
                        exerciciosCompletos: 0,
                        simuladosRealizados: 0
                    }
                }
            ];
            localStorage.setItem(this.storageKey, JSON.stringify(defaultUsers));
        }
    },
    
    register: function(name, email, password, birthdate, interests = []) {
        this.init();
        
        const users = this.getUsers();
        
        if (users.find(user => user.email === email)) {
            alert('Este e-mail já está cadastrado!');
            return false;
        }
        
        if (password.length < 6) {
            alert('A senha deve ter pelo menos 6 caracteres!');
            return false;
        }
        
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            birthdate: birthdate,
            interests: interests,
            createdAt: new Date().toISOString(),
            progress: {
                pontos: 0,
                exerciciosCompletos: 0,
                simuladosRealizados: 0,
                tempoEstudo: 0
            }
        };
        
        users.push(newUser);
        localStorage.setItem(this.storageKey, JSON.stringify(users));
        
        // Login automático após cadastro
        this.login(email, password, true);
        return true;
    },
    
    login: function(email, password, remember = false) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            const { password, ...userWithoutPassword } = user;
            
            if (remember) {
                localStorage.setItem(this.currentUserKey, JSON.stringify(userWithoutPassword));
            } else {
                sessionStorage.setItem(this.currentUserKey, JSON.stringify(userWithoutPassword));
            }
            
            localStorage.setItem('usuarioLogado', JSON.stringify(userWithoutPassword));
            
            return true;
        }
        
        return false;
    },
    
    logout: function() {
        localStorage.removeItem(this.currentUserKey);
        sessionStorage.removeItem(this.currentUserKey);
        localStorage.removeItem('usuarioLogado'); // Sistema antigo
        window.location.href = '../index.html';
    },
    
    isLoggedIn: function() {
        return this.getCurrentUser() !== null;
    },
    
    getCurrentUser: function() {
        let user = localStorage.getItem(this.currentUserKey) || sessionStorage.getItem(this.currentUserKey);
        
        if (!user) {
            user = localStorage.getItem('usuarioLogado');
        }
        
        return user ? JSON.parse(user) : null;
    },
    
    getUsers: function() {
        return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    },
    
    requestPasswordReset: function(email) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email);
        
        if (user) {
            alert(`Instruções de recuperação enviadas para: ${email}`);
            return true;
        } else {
            alert('E-mail não encontrado!');
            return false;
        }
    },
    
    updateProfile: function(userId, updates) {
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            localStorage.setItem(this.storageKey, JSON.stringify(users));
            
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                const { password, ...userWithoutPassword } = users[userIndex];
                if (localStorage.getItem(this.currentUserKey)) {
                    localStorage.setItem(this.currentUserKey, JSON.stringify(userWithoutPassword));
                } else {
                    sessionStorage.setItem(this.currentUserKey, JSON.stringify(userWithoutPassword));
                }
                localStorage.setItem('usuarioLogado', JSON.stringify(userWithoutPassword));
            }
            
            return true;
        }
        
        return false;
    },
    
    addPoints: function(userId, pontos, tipo = 'exercicio') {
        const user = this.getCurrentUser();
        if (user && user.id === userId) {
            const updates = {
                progress: {
                    ...user.progress,
                    pontos: user.progress.pontos + pontos
                }
            };
            
            if (tipo === 'exercicio') {
                updates.progress.exerciciosCompletos += 1;
            } else if (tipo === 'simulado') {
                updates.progress.simuladosRealizados += 1;
            }
            
            return this.updateProfile(userId, updates);
        }
        return false;
    },
    
    addStudyTime: function(userId, minutos) {
        const user = this.getCurrentUser();
        if (user && user.id === userId) {
            const updates = {
                progress: {
                    ...user.progress,
                    tempoEstudo: user.progress.tempoEstudo + minutos
                }
            };
            return this.updateProfile(userId, updates);
        }
        return false;
    }
};

auth.init();