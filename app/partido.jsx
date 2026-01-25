import { useLocalSearchParams } from 'expo-router';
import {
    FlatList,
    Image,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View
} from 'react-native';
import equipos from './datosEquipos';

// Esta es la pantalla del partido donde se muestran los equipos seleccionados
export default function PantallaPartido() {
    // Recogemos los parametros que nos llegan de la pantalla anterior
    const params = useLocalSearchParams();

    // Convertimos a numero porque los params vienen como string
    const indiceIzq = parseInt(params.equipoIzq) || 0;
    const indiceDer = parseInt(params.equipoDer) || 1;

    const equipoIzq = equipos[indiceIzq];
    const equipoDer = equipos[indiceDer];

    return (
        <SafeAreaView style={estilos.contenedor}>
            <Text style={estilos.titulo}>¡PARTIDO!</Text>

            <View style={estilos.contenedorColumnas}>

                {/* COLUMNA IZQUIERDA */}
                <View style={estilos.columna}>
                    <Image source={equipoIzq.logo} style={estilos.logo} />
                    <Text style={estilos.nombreEquipo}>{equipoIzq.nombre}</Text>

                    {/* Marcador*/}
                    <View style={estilos.marcador}>
                        <Text style={estilos.textoMarcador}>0 pts</Text>
                    </View>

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
                </View>

                {/* COLUMNA DERECHA */}
                <View style={estilos.columna}>
                    <Image source={equipoDer.logo} style={estilos.logo} />
                    <Text style={estilos.nombreEquipo}>{equipoDer.nombre}</Text>

                    <View style={estilos.marcador}>
                        <Text style={estilos.textoMarcador}>0 pts</Text>
                    </View>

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
//Estilos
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
        flex: 2,
        alignItems: 'center',
        padding: 10,
        marginHorizontal: 5,

    },
    columnaCentral: {
        flex: 1,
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
    },
    marcador: {
        backgroundColor: '#0f3460',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: '#ffd700',
        marginBottom: 10,
    },
    textoMarcador: {
        color: '#ffd700',
        fontWeight: 'bold',
        fontSize: 14,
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
