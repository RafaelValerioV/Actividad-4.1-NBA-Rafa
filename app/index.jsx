import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    FlatList,
    Image,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import equipos from './datosEquipos';

export default function PantallaSeleccion() {
    const router = useRouter();

    // Estados para guardar el indice del equipo seleccionado en cada columna
    const [equipoIzquierda, setEquipoIzquierda] = useState(0);
    const [equipoDerecha, setEquipoDerecha] = useState(1);

    // Funcion para cambiar al siguiente equipo (funciona como si fuera un carrusel)
    const cambiarEquipo = (columna) => {
        if (columna === 'izquierda') {
            const siguienteIndice = (equipoIzquierda + 1) % equipos.length;
            setEquipoIzquierda(siguienteIndice);
        } else {
            const siguienteIndice = (equipoDerecha + 1) % equipos.length;
            setEquipoDerecha(siguienteIndice);
        }
    };

    // Funcion que navega a la pantalla del partido pasando los equipos seleccionados
    const irAlPartido = () => {
        router.push({
            pathname: '/partido',
            params: {
                equipoIzq: equipoIzquierda,
                equipoDer: equipoDerecha
            }
        });
    };

    const equipoIzq = equipos[equipoIzquierda];
    const equipoDer = equipos[equipoDerecha];

    return (
        // Uso SafeAreaView porque añade padding automático (al menos en iOS)
        <SafeAreaView style={estilos.contenedor}>
            <Text style={estilos.titulo}>SELECCIONA TU EQUIPO</Text>

            <View style={estilos.contenedorColumnas}>

                {/* COLUMNA IZQUIERDA */}
                <View style={estilos.columna}>
                    <Image source={equipoIzq.logo} style={estilos.logo} />
                    <Text style={estilos.nombreEquipo}>{equipoIzq.nombre}</Text>

                    <TouchableOpacity
                        style={estilos.botonCambiar}
                        onPress={() => cambiarEquipo('izquierda')}
                    >
                        <Text style={estilos.textoBoton}>CAMBIAR</Text>
                    </TouchableOpacity>

                    <FlatList
                        data={equipoIzq.jugadores}
                        renderItem={({ item, index }) => (
                            <Text style={estilos.jugador}>{index + 1}. {item}</Text>
                        )}
                        keyExtractor={(item, index) => index.toString()}
                        style={estilos.listaJugadores}
                    />
                </View>

                {/* COLUMNA CENTRAL */}
                <View style={estilos.columnaCentral}>
                    <Text style={estilos.vs}>VS</Text>

                    <TouchableOpacity
                        style={estilos.botonJugar}
                        onPress={irAlPartido}
                    >
                        <Text style={estilos.textoBotonJugar}>JUGAR</Text>
                    </TouchableOpacity>
                </View>

                {/* COLUMNA DERECHA */}
                <View style={estilos.columna}>
                    <Image source={equipoDer.logo} style={estilos.logo} />
                    <Text style={estilos.nombreEquipo}>{equipoDer.nombre}</Text>
                    {/* <Text style={estilos.temporada}>{equipoDer.temporada}</Text> Eliminado año */}

                    <TouchableOpacity
                        style={estilos.botonCambiar}
                        onPress={() => cambiarEquipo('derecha')}
                    >
                        <Text style={estilos.textoBoton}>CAMBIAR</Text>
                    </TouchableOpacity>

                    <FlatList
                        data={equipoDer.jugadores}
                        renderItem={({ item, index }) => (
                            <Text style={estilos.jugador}>{index + 1}. {item}</Text>
                        )}
                        keyExtractor={(item, index) => index.toString()}
                        style={estilos.listaJugadores}
                    />
                </View>

            </View>
        </SafeAreaView>
    );
}
// El estilo para que quede retro
const estilos = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#1a1a2e',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffd700',
        textAlign: 'center',
        marginVertical: 15,
        textShadowColor: '#ff6b00',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
        letterSpacing: 3,
    },
    contenedorColumnas: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    columna: {
        flex: 1,
        alignItems: 'center',
        padding: 8,
        marginHorizontal: 3,

    },
    columnaCentral: {
        width: 70,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 50,
    },
    logo: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 10,
    },
    nombreEquipo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
    },
    temporada: {
        fontSize: 11,
        color: '#888888',
        marginBottom: 10,
    },
    vs: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#e94560',
        textShadowColor: '#ff0000',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 10,
        marginBottom: 30,
    },
    botonCambiar: {
        backgroundColor: '#0f3460',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: '#e94560',
        marginBottom: 10,
    },
    textoBoton: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    botonJugar: {
        backgroundColor: '#e94560',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#ffd700',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#ffd700',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 10,
    },
    textoBotonJugar: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 14,
        flexShrink: 0,
    },
    listaJugadores: {
        flex: 1,
        width: '100%',
    },
    jugador: {
        color: '#cccccc',
        fontSize: 11,
        paddingVertical: 3,
        paddingLeft: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#2a2a4e',
    },
});
