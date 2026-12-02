

// SCREEN — Detalhe de uma frase

import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { ScreenTemplate } from '../components/templates/ScreenTemplate';
import { DetalheFrase } from '../components/organisms/DetalheFrase';
import { Button } from '../components/atoms/Button';
import {
  obterFrasePorId,
  verificarFavoritoFrase,
  adicionarFavoritoFrase,
  removerFavoritoFrase,
} from '../services/frases';
import { espacamentos, tipografia } from '../theme';
import { useTema } from '../theme/useTema';

export function FraseDetalheScreen({ navigation, route }) {
  const { cores } = useTema();

  const estilos = useMemo(
    () => criarEstilos(cores),
    [cores]
  );

  const frase =
    route.params?.frase;

  const categoria =
    route.params?.categoria;

  // ==========================================================
  // FRASE NÃO ENCONTRADA
  // ==========================================================

  if (!frase) {
    return (
      <ScreenTemplate
        titulo="Frase"
        aoVoltar={() => navigation.goBack()}
      >
        <Text style={estilos.erro}>
          Frase não encontrada.
        </Text>
      </ScreenTemplate>
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <ScreenTemplate titulo="Frase"
      aoVoltar={() => navigation.goBack()}>

      {carregando ? (
        <ActivityIndicator color={cores.primaria} style={estilos.estado} />
      ) : erro || !frase ? (
        <View style={estilos.estado}>
          <Text style={[estilos.erro, { color: cores.perigo }]}>
            {erro || 'Frase não encontrada.'}
          </Text>

        <View style={estilos.divisor} />

        <Text style={estilos.espanhol}>
          {frase.espanhol}
        </Text>

      </View>

      {/* CATEGORIA */}

      <View style={estilos.categoria}>
        <Text style={estilos.categoriaTexto}>
          {categoria?.nome ?? 'Português'}
        </Text>
      </View>

      {/* PRONUNCIAÇÃO */}

      <View style={estilos.pronunciacao}>

        <Ionicons
          name="play-circle-outline"
          size={22}
          color={cores.texto}
        />

        <Text style={estilos.pronunciacaoTexto}>
          Escuchar pronunciación
        </Text>

      </View>

    </ScreenTemplate>
  );
}

const estilos = StyleSheet.create({
  estado: { marginTop: espacamentos.xl, gap: espacamentos.md },
  erro: { fontSize: tipografia.corpo, textAlign: 'center' },
});
