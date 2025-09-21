import React, { useState, useRef, createContext, useContext, useMemo, useEffect } from 'react';

// --- ÍCONOS SVG (Compatibles con React y React Native) ---
// Estos componentes no necesitan cambios.
const HomeIcon = ({ color }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 22V12H15V22" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = ({ color }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 21L16.65 16.65" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HeartIcon = ({ color, filled }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? color : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.84 4.61C20.3292 4.09904 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.09904 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59097 2.9987 4.1917 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7564 11.2728 22.0329 10.6054C22.3095 9.9379 22.4518 9.22249 22.4518 8.5C22.4518 7.77751 22.3095 7.0621 22.0329 6.39464C21.7564 5.72718 21.351 5.12075 20.84 4.61Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserIcon = ({ color }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BellIcon = ({ color }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 22.0001 12 22C11.6496 22.0001 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
// --- FIN DE ÍCONOS ---

// -- CONTEXTO GLOBAL DE LA APP --
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Alex Martinez',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    preferences: {
      categories: ['Educativo', 'Cultural'],
      notifications: true,
    }
  });

  const [events, setEvents] = useState([
    { id: '1', title: 'Conferencia de IA y Futuro', date: '25 SEP, 2025 - 18:00', location: 'Auditorio Principal', category: 'Educativo', description: 'Expertos internacionales discuten el futuro de la inteligencia artificial y su impacto en la sociedad.', image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80', featured: true },
    { id: '2', title: 'Festival de Jazz', date: '28 SEP, 2025 - 20:00', location: 'Plaza Central', category: 'Cultural', description: 'Noche de jazz en vivo con artistas locales e invitados especiales. No te lo pierdas.', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80', featured: false },
    { id: '3', title: 'Maratón Anual de la Ciudad', date: '05 OCT, 2025 - 07:00', location: 'Punto de partida: Parque Central', category: 'Deportivo', description: 'Corre por una causa en el maratón más grande de la ciudad. Inscríbete ya.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80', featured: true },
    { id: '4', title: 'Networking para Emprendedores', date: '10 OCT, 2025 - 19:00', location: 'Co-Work Space XYZ', category: 'Social', description: 'Conecta con otros emprendedores, comparte ideas y crea sinergias para tu próximo proyecto.', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&q=80', featured: false },
    { id: '5', title: 'Exposición de Arte Moderno', date: '15 OCT, 2025 - 11:00', location: 'Museo de Arte Contemporáneo', category: 'Cultural', description: 'Descubre las obras de los artistas emergentes más prometedores de la región.', image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=500&q=80', featured: false },
  ]);

  const [favorites, setFavorites] = useState(['2']);

  const toggleFavorite = (eventId) => {
    setFavorites(prev => 
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
  };

  const updateUser = (newUserData) => {
      setUser(prev => ({...prev, ...newUserData}));
  };

  const value = {
    user,
    updateUser,
    events,
    favorites,
    toggleFavorite,
    getFavoriteEvents: () => events.filter(event => favorites.includes(event.id)),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

const useApp = () => useContext(AppContext);

// --- COMPONENTES REUTILIZABLES ---

const EventCard = ({ event, onPress, isFavorite, onToggleFavorite }) => {
    // La animación se simplifica para la web con CSS
    const [isScaled, setIsScaled] = useState(false);

    const handleFavoritePress = (e) => {
        e.stopPropagation(); // Evita que el click se propague al card principal
        onToggleFavorite(event.id);
        setIsScaled(true);
        setTimeout(() => setIsScaled(false), 300); // Duración de la animación
    };
    
    // Estilo para la animación del corazón
    const favoriteButtonStyle = {
      ...styles.favoriteButton,
      transform: isScaled ? 'scale(1.3)' : 'scale(1)',
      transition: 'transform 0.15s ease-in-out',
    };

    return (
        <div style={styles.card} onClick={() => onPress(event)}>
            <img src={event.image} style={styles.cardImage} alt={event.title} />
            <div style={styles.cardContent}>
                <p style={styles.cardCategory}>{event.category.toUpperCase()}</p>
                <p style={styles.cardTitle}>{event.title}</p>
                <p style={styles.cardDate}>{event.date}</p>
                <p style={styles.cardLocation}>{event.location}</p>
            </div>
            <button onClick={handleFavoritePress} style={favoriteButtonStyle}>
                <HeartIcon color="#FF6347" filled={isFavorite} />
            </button>
        </div>
    );
};


// --- PANTALLAS PRINCIPALES ---

const HomeScreen = ({ navigation }) => {
  const { events, favorites, toggleFavorite } = useApp();
  const featuredEvents = events.filter(e => e.featured);
  const upcomingEvents = events.filter(e => !e.featured);

  return (
    <div style={styles.screen}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Cuaadcitos</h1>
        <button style={styles.iconButton} onClick={() => navigation.navigate('ProfileStack', { screen: 'Notifications' })}>
            <BellIcon color="#333" />
        </button>
      </div>

      <h2 style={styles.sectionTitle}>Destacados</h2>
      <div style={styles.horizontalScroll}>
        {featuredEvents.map(item => (
          <div key={item.id} style={styles.featuredItem}>
            <EventCard 
              event={item}
              onPress={(event) => navigation.navigate('EventDetail', { event })}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        ))}
      </div>

      <h2 style={styles.sectionTitle}>Próximos Eventos</h2>
      <div style={{padding: '0 20px'}}>
        {upcomingEvents.map(event => (
           <EventCard 
              key={event.id}
              event={event}
              onPress={(event) => navigation.navigate('EventDetail', { event })}
              isFavorite={favorites.includes(event.id)}
              onToggleFavorite={toggleFavorite}
            />
        ))}
      </div>
    </div>
  );
};

const SearchScreen = ({ navigation }) => {
  const { events, favorites, toggleFavorite } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const categories = ['Todos', 'Educativo', 'Cultural', 'Deportivo', 'Social'];

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesCategory = selectedCategory === 'Todos' || event.category === selectedCategory;
      const matchesQuery = event.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [events, query, selectedCategory]);

  return (
    <div style={styles.screen}>
      <div style={styles.searchHeader}>
        <input
          type="text"
          style={styles.searchInput}
          placeholder="Buscar evento..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <div style={{ padding: '10px 0' }}>
        <div style={styles.horizontalScroll}>
          {categories.map(category => (
            <button 
              key={category} 
              style={{...styles.chip, ...(selectedCategory === category ? styles.chipSelected : {})}}
              onClick={() => setSelectedCategory(category)}
            >
              <span style={{...styles.chipText, ...(selectedCategory === category ? styles.chipTextSelected : {})}}>{category}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{padding: '0 20px'}}>
        {filteredEvents.length > 0 ? filteredEvents.map(item => (
           <EventCard 
            key={item.id}
            event={item}
            onPress={(event) => navigation.navigate('EventDetail', { event })}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={toggleFavorite}
          />
        )) : <p style={styles.emptyText}>No se encontraron eventos.</p>}
      </div>
    </div>
  );
};

const FavoritesScreen = ({ navigation }) => {
  const { getFavoriteEvents, favorites, toggleFavorite } = useApp();
  const favoriteEvents = getFavoriteEvents();
  
  return (
    <div style={styles.screen}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Favoritos</h1>
      </div>
      <div style={{padding: '0 20px'}}>
      {favoriteEvents.length > 0 ? (
        favoriteEvents.map(item => (
            <EventCard 
              key={item.id}
              event={item}
              onPress={(event) => navigation.navigate('EventDetail', { event })}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))
      ) : (
        <div style={styles.emptyContainer}>
            <HeartIcon color="#ccc" filled={false}/>
            <p style={styles.emptyText}>Aún no tienes eventos favoritos.</p>
            <p style={styles.emptySubText}>Toca el corazón en un evento para guardarlo aquí.</p>
        </div>
      )}
      </div>
    </div>
  );
};


const ProfileScreen = ({ navigation }) => {
  const { user, updateUser } = useApp();
  const [name, setName] = useState(user.name);
  const [notifications, setNotifications] = useState(user.preferences.notifications);

  const handleSaveChanges = () => {
    updateUser({ name, preferences: { ...user.preferences, notifications } });
    alert('Perfil actualizado');
  };

  return (
    <div style={styles.screen}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Mi Perfil</h1>
      </div>
      <div style={styles.profileContainer}>
        <img src={user.photo} style={styles.profilePhoto} alt="Foto de perfil" />
        <p style={styles.profileName}>{user.name}</p>
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Nombre</label>
        <input
          type="text"
          style={styles.input}
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Categorías Preferidas</label>
        <div style={styles.chipContainer}>
            {user.preferences.categories.map(cat => <div key={cat} style={{...styles.chip, ...styles.chipSelected}}><span style={{...styles.chipText, ...styles.chipTextSelected}}>{cat}</span></div>)}
        </div>
         <button style={styles.linkButton}>
            <span style={styles.linkText}>Editar categorías</span>
        </button>
      </div>
      <div style={{...styles.formGroup, ...styles.switchGroup}}>
        <label style={styles.label}>Activar Notificaciones</label>
        <input 
            type="checkbox" 
            checked={notifications} 
            onChange={() => setNotifications(prev => !prev)} 
        />
      </div>
      <button style={styles.linkButton} onClick={() => navigation.navigate('Notifications')}>
        <span style={styles.linkText}>Ver historial de notificaciones</span>
      </button>
      <button style={styles.saveButton} onClick={handleSaveChanges}>
        <span style={styles.saveButtonText}>Guardar Cambios</span>
      </button>
    </div>
  );
};

const EventDetailScreen = ({ route, navigation }) => {
  const { event } = route.params;
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(event.id);

  const handleShare = async () => {
    const shareData = {
        title: `Evento: ${event.title}`,
        text: `¡Mira este evento: ${event.title}! Se llevará a cabo el ${event.date} en ${event.location}.`,
        url: 'https://cuaadcitos-app.com/evento/' + event.id,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert('La función de compartir no está disponible en este navegador.');
      }
    } catch (error) {
      console.log('Error al compartir:', error);
    }
  };

  return (
    <div style={{...styles.screen, paddingBottom: '50px'}}>
      <img src={event.image} style={styles.detailImage} alt={event.title} />
      <div style={styles.detailContent}>
        <p style={styles.detailCategory}>{event.category.toUpperCase()}</p>
        <h1 style={styles.detailTitle}>{event.title}</h1>
        <p style={styles.detailInfo}>{event.date}</p>
        <p style={styles.detailInfo}>{event.location}</p>
        <p style={styles.detailDescription}>{event.description}</p>
      </div>
      <div style={styles.detailActions}>
        <button style={styles.actionButton} onClick={handleShare}>
          <span style={styles.actionButtonText}>Compartir</span>
        </button>
        <button style={styles.actionButton} onClick={() => toggleFavorite(event.id)}>
           <HeartIcon color="#FF6347" filled={isFavorite} />
           <span style={styles.actionButtonText}> {isFavorite ? 'En Favoritos' : 'Añadir a Favoritos'}</span>
        </button>
      </div>
    </div>
  );
};


const NotificationsScreen = () => {
  const notificationsData = [
    { id: '1', text: 'Recordatorio: "Conferencia de IA y Futuro" empieza en 1 hora.', time: 'hace 5 min' },
    { id: '2', text: '¡Nuevo evento deportivo! "Maratón Anual de la Ciudad" ha sido añadido.', time: 'hace 2 horas' },
    { id: '3', text: 'No te pierdas el "Festival de Jazz" esta noche.', time: 'ayer' }
  ];

  return (
    <div style={styles.screen}>
       <div style={styles.header}>
            <h1 style={styles.headerTitle}>Notificaciones</h1>
       </div>
      {notificationsData.map(item => (
          <div key={item.id} style={styles.notificationItem}>
            <BellIcon color="#555" />
            <div style={styles.notificationTextContainer}>
                <p style={styles.notificationText}>{item.text}</p>
                <p style={styles.notificationTime}>{item.time}</p>
            </div>
          </div>
        ))}
    </div>
  );
};


// --- SISTEMA DE NAVEGACIÓN (Simulado para web) ---
// Este sistema utiliza el estado de React para mostrar/ocultar pantallas.
const createStackNavigator = () => {
    // El componente Stack acepta una prop 'navigation' que es el controlador del TabNavigator padre.
    return ({ screens, initialRouteName, navigation: tabNavigation }) => {
        const [stack, setStack] = useState([{ name: initialRouteName, params: {} }]);
        
        // Se crea un objeto de navegación "inteligente" para las pantallas de este stack.
        const stackNavigation = {
            navigate: (name, params = {}) => {
                // Si la pantalla existe en este stack, se navega internamente.
                if (screens[name]) {
                    setStack(prev => [...prev, { name, params }]);
                } else if (tabNavigation) {
                    // Si no, se delega la navegación al TabNavigator padre.
                    tabNavigation.navigate(name, params);
                } else {
                    console.error(`Error de navegación: pantalla "${name}" no encontrada.`);
                }
            },
            goBack: () => setStack(prev => prev.length > 1 ? prev.slice(0, -1) : prev),
        };
        
        const currentRoute = stack[stack.length - 1];
        const ScreenComponent = screens[currentRoute.name];

        // Se añade una guarda para evitar que la app crashee si la pantalla no se encuentra.
        if (!ScreenComponent) {
            return <div>Error: Pantalla para la ruta "{currentRoute.name}" no encontrada.</div>;
        }

        // Se pasa el objeto de navegación inteligente a la pantalla renderizada.
        return <ScreenComponent route={currentRoute} navigation={stackNavigation} />;
    };
};

// Componentes que definen las pantallas de cada stack
// Aceptan la prop 'navigation' y la pasan al componente Stack.
const HomeStackNavigator = ({ navigation }) => {
    const Stack = createStackNavigator();
    return (
        <Stack 
            initialRouteName="Home"
            screens={{
                Home: HomeScreen,
                EventDetail: EventDetailScreen,
            }}
            navigation={navigation}
        />
    );
};

const ProfileStackNavigator = ({ navigation }) => {
    const Stack = createStackNavigator();
    return (
        <Stack
            initialRouteName="Profile"
            screens={{
                Profile: ProfileScreen,
                Notifications: NotificationsScreen,
            }}
            navigation={navigation}
        />
    );
};


// --- COMPONENTE PRINCIPAL DE LA APP ---
export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const screens = {
    Home: { component: HomeStackNavigator, options: { title: 'Inicio', icon: HomeIcon } },
    Search: { component: SearchScreen, options: { title: 'Buscar', icon: SearchIcon } },
    Favorites: { component: FavoritesScreen, options: { title: 'Favoritos', icon: HeartIcon } },
    ProfileStack: { component: ProfileStackNavigator, options: { title: 'Perfil', icon: UserIcon } },
  };
  
  // Controlador de navegación para las pestañas (Tabs).
  const navigation = {
      navigate: (tabName) => {
          // Se comprueba que la pestaña de destino exista antes de cambiar el estado.
          if (screens[tabName]) {
              setActiveTab(tabName);
          } else {
              console.error(`La pestaña "${tabName}" no existe.`);
          }
      },
  };

  const ActiveScreen = screens[activeTab]?.component;

  // Guarda para el caso de que un componente de pantalla no esté definido.
  if (!ActiveScreen) {
    return <div>Error: La pestaña activa "{activeTab}" no tiene un componente asociado.</div>;
  }

  return (
    <AppProvider>
        <div style={styles.appContainer}>
            <div style={styles.contentArea}>
                {/* Se pasa el controlador de pestañas a la pantalla activa. */}
                <ActiveScreen navigation={navigation} />
            </div>
            <div style={styles.tabBar}>
              {Object.entries(screens).map(([name, { options }]) => {
                const Icon = options.icon;
                const isActive = activeTab === name;
                return (
                    <button key={name} style={styles.tabItem} onClick={() => setActiveTab(name)}>
                      <Icon color={isActive ? '#FF6347' : '#8e8e93'} />
                      <span style={{ color: isActive ? '#FF6347' : '#8e8e93', fontSize: 10 }}>{options.title}</span>
                    </button>
                )
              })}
            </div>
        </div>
    </AppProvider>
  );
}


// --- HOJA DE ESTILOS (Convertida a objetos de estilo de JavaScript) ---
const styles = {
  appContainer: { display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '420px', margin: '0 auto', border: '1px solid #ccc', position: 'relative' },
  contentArea: { flex: 1, overflowY: 'auto', paddingBottom: '60px' },
  screen: { flex: 1, backgroundColor: '#f4f6f8', fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' },
  headerTitle: { fontSize: '28px', fontWeight: 'bold', color: '#333', margin: 0 },
  sectionTitle: { fontSize: '20px', fontWeight: 'bold', color: '#333', padding: '0 20px', marginBottom: '15px', marginTop: '10px' },
  card: { backgroundColor: '#fff', borderRadius: '12px', marginBottom: '20px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', cursor: 'pointer', position: 'relative' },
  cardImage: { width: '100%', height: '150px', objectFit: 'cover' },
  cardContent: { padding: '15px' },
  cardCategory: { fontSize: '12px', color: '#FF6347', fontWeight: 'bold', marginBottom: '5px', margin: 0 },
  cardTitle: { fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '5px', margin: 0 },
  cardDate: { fontSize: '14px', color: '#666', marginBottom: '2px', margin: 0 },
  cardLocation: { fontSize: '14px', color: '#666', margin: 0 },
  favoriteButton: { position: 'absolute', top: '15px', right: '15px', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: '20px', padding: '5px', border: 'none', cursor: 'pointer' },
  tabBar: { display: 'flex', height: '60px', borderTop: '1px solid #e0e0e0', backgroundColor: '#fff', position: 'absolute', bottom: 0, width: '100%' },
  tabItem: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer' },
  searchHeader: { padding: '20px', backgroundColor: '#fff' },
  searchInput: { width: '100%', boxSizing: 'border-box', height: '45px', backgroundColor: '#f0f0f0', borderRadius: '10px', padding: '0 15px', fontSize: '16px', border: 'none' },
  chipContainer: { display: 'flex', flexWrap: 'wrap', marginBottom: '10px' },
  chip: { padding: '8px 15px', backgroundColor: '#e0e0e0', borderRadius: '20px', marginRight: '10px', marginBottom: '10px', border: 'none', cursor: 'pointer' },
  chipSelected: { backgroundColor: '#FF6347' },
  chipText: { color: '#333' },
  chipTextSelected: { color: '#fff' },
  emptyText: { textAlign: 'center', marginTop: '50px', color: '#666', fontSize: '16px' },
  emptyContainer: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '300px' },
  emptySubText: { color: '#999', marginTop: '10px', textAlign: 'center', maxWidth: '70%' },
  profileContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' },
  profilePhoto: { width: '100px', height: '100px', borderRadius: '50%', marginBottom: '10px', objectFit: 'cover' },
  profileName: { fontSize: '22px', fontWeight: 'bold', margin: 0 },
  formGroup: { padding: '0 20px', marginBottom: '20px' },
  label: { display: 'block', fontSize: '16px', color: '#666', marginBottom: '8px' },
  input: { width: '100%', boxSizing: 'border-box', height: '45px', backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px', padding: '0 10px' },
  switchGroup: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  linkButton: { background: 'none', border: 'none', padding: '0 20px', marginBottom: '20px', cursor: 'pointer' },
  linkText: { color: '#FF6347', textDecoration: 'underline' },
  saveButton: { backgroundColor: '#FF6347', margin: '0 20px', padding: '15px', borderRadius: '10px', border: 'none', width: 'calc(100% - 40px)', cursor: 'pointer' },
  saveButtonText: { color: '#fff', fontSize: '16px', fontWeight: 'bold' },
  detailImage: { width: '100%', height: '250px', objectFit: 'cover' },
  detailContent: { padding: '20px' },
  detailCategory: { fontSize: '14px', color: '#FF6347', fontWeight: 'bold', marginBottom: '8px' },
  detailTitle: { fontSize: '26px', fontWeight: 'bold', color: '#333', marginBottom: '10px', margin: '0 0 10px 0' },
  detailInfo: { fontSize: '16px', color: '#666', marginBottom: '5px' },
  detailDescription: { fontSize: '16px', color: '#333', lineHeight: 1.5, marginTop: '15px' },
  detailActions: { display: 'flex', justifyContent: 'space-around', padding: '20px', borderTop: '1px solid #e0e0e0' },
  actionButton: { display: 'flex', alignItems: 'center', padding: '10px', background: 'none', border: 'none', cursor: 'pointer' },
  actionButtonText: { fontSize: '16px', color: '#333', marginLeft: '5px' },
  notificationItem: { display: 'flex', alignItems: 'center', backgroundColor: '#fff', padding: '15px', borderBottom: '1px solid #eee', margin: '0 20px 10px 20px', borderRadius: '10px' },
  notificationTextContainer: { marginLeft: '15px', flex: 1 },
  notificationText: { fontSize: '15px', color: '#333', margin: 0 },
  notificationTime: { fontSize: '12px', color: '#999', marginTop: '4px', margin: 0 },
  iconButton: { background: 'none', border: 'none', padding: 0, cursor: 'pointer' },
  horizontalScroll: { display: 'flex', overflowX: 'auto', padding: '0 20px', scrollbarWidth: 'none' /* Firefox */ },
  featuredItem: { width: '300px', flexShrink: 0, marginRight: '15px' },
};
e.g., “Initial commit: full app prototype in App.js”
