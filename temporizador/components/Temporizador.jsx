
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Vibration } from 'react-native';

export default function Temporizador() {
  const [segundosRestantes, setSegundosRestantes] = useState(1500); 
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoInicialEmMinutos, setTempoInicialEmMinutos] = useState(25);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);
  const [inputMinutos, setInputMinutos] = useState('25');

  useEffect(() => {
    let intervalo = null;

    if (ativo && segundosRestantes > 0) {
      intervalo = setInterval(() => {
        setSegundosRestantes(prev => prev - 1);
      }, 1000);
    }

    return () => {
      if (intervalo) clearInterval(intervalo);
    };
  }, [ativo, segundosRestantes]);

  useEffect(() => {
    if (segundosRestantes === 0 && ativo) {
      setAtivo(false);
      setSessoesCompletas(prev => prev + 1);
      setTempoTotalEstudado(prev => prev + tempoInicialEmMinutos);
      
      Vibration.vibrate([0, 500, 200, 500]);
    }
  }, [segundosRestantes, ativo, tempoInicialEmMinutos]);

  const iniciar = () => {
    if (segundosRestantes > 0) {
      setAtivo(true);
    }
  };

  const pausar = () => {
    setAtivo(false);
  };

  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(tempoInicialEmMinutos * 60);
  };

  const aplicarNovoTempo = () => {
    const minutos = parseInt(inputMinutos) || 0;
    if (minutos > 0) {
      setTempoInicialEmMinutos(minutos);
      setSegundosRestantes(minutos * 60);
      setAtivo(false);
    }
  };

  const formatarTempo = (segundos) => {
    const mins = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${String(mins).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  };

  const corDisplay = segundosRestantes < 60 && segundosRestantes > 0 ? '#ff4444' : '#2196F3';
  const mensagemFinal = segundosRestantes === 0 ? 'Sessão Concluída!' : '';

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Temporizador</Text>

      {/* Configuração de Tempo */}
      <View style={styles.configContainer}>
        <Text style={styles.label}>Definir Minutos:</Text>
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            value={inputMinutos}
            onChangeText={setInputMinutos}
            keyboardType="numeric"
            placeholder="25"
            editable={!ativo}
          />
          <TouchableOpacity
            style={[styles.btnPequeno, ativo && styles.btnDesabilitado]}
            onPress={aplicarNovoTempo}
            disabled={ativo}
          >
            <Text style={styles.btnTexto}>Aplicar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Display do Timer */}
      <View style={[styles.displayContainer, { backgroundColor: corDisplay }]}>
        <Text style={styles.displayTempo}>{formatarTempo(segundosRestantes)}</Text>
        {mensagemFinal !== '' && (
          <Text style={styles.mensagemFinal}>{mensagemFinal}</Text>
        )}
      </View>

      {/* Controles */}
      <View style={styles.controlesContainer}>
        <TouchableOpacity
          style={[styles.btn, styles.btnIniciar, (ativo || segundosRestantes === 0) && styles.btnDesabilitado]}
          onPress={iniciar}
          disabled={ativo || segundosRestantes === 0}
        >
          <Text style={styles.btnTexto}>Iniciar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnPausar, !ativo && styles.btnDesabilitado]}
          onPress={pausar}
          disabled={!ativo}
        >
          <Text style={styles.btnTexto}>Pausar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnResetar]}
          onPress={resetar}
        >
          <Text style={styles.btnTexto}>Resetar</Text>
        </TouchableOpacity>
      </View>

      {/* Estatísticas */}
      <View style={styles.estatisticasContainer}>
        <Text style={styles.estatisticasTitulo}>Estatísticas</Text>
        <View style={styles.estatisticasRow}>
          <View style={styles.estatItem}>
            <Text style={styles.estatNumero}>{sessoesCompletas}</Text>
            <Text style={styles.estatLabel}>Sessões Completas</Text>
          </View>
          <View style={styles.estatItem}>
            <Text style={styles.estatNumero}>{tempoTotalEstudado}</Text>
            <Text style={styles.estatLabel}>Minutos Totais</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  configContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#555',
    fontWeight: '600',
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fafafa',
  },
  btnPequeno: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  displayContainer: {
    padding: 40,
    borderRadius: 15,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  displayTempo: {
    fontSize: 72,
    fontWeight: 'bold',
    color: 'white',
    fontVariant: ['tabular-nums'],
  },
  mensagemFinal: {
    fontSize: 20,
    color: 'white',
    marginTop: 15,
    fontWeight: '600',
  },
  controlesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  btnIniciar: {
    backgroundColor: '#4CAF50',
  },
  btnPausar: {
    backgroundColor: '#FF9800',
  },
  btnResetar: {
    backgroundColor: '#f44336',
  },
  btnDesabilitado: {
    opacity: 0.5,
  },
  btnTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  estatisticasContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  estatisticasTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  estatisticasRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  estatItem: {
    alignItems: 'center',
  },
  estatNumero: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  estatLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});