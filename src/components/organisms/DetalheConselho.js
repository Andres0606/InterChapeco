// ORGANISM — DetalheConselho

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { AvatarIcone } from '../atoms/AvatarIcone';
import { Etiqueta } from '../atoms/Etiqueta';

import {
  espacamentos,
  raios,
  tipografia,
} from '../../theme';

import { useTema } from '../../theme/useTema';

import {
  usePreferencias,
} from '../../contexts/PreferenciasContext';

import { traduzirPais } from '../../i18n/catalogosPaises';

import {
  rotuloCatalogo3,
} from '../../i18n/catalogosGrupo3';

import {
  formatarDataPublicacao,
} from '../../utils/formatacao';

export function DetalheConselho({
  conselho,
  aoCurtir,
  ocupado = false,
  aoEditar,
}) {
  const { t, idioma } = usePreferencias();
  const { cores } = useTema();

  if (!conselho) return null;

  return (
    <View style={estilos.container}>

      {/* AUTOR */}

      <View style={estilos.cabecalho}>
        <AvatarIcone
          icone="person-outline"
          tamanho={48}
          uri={conselho.fotoAutor}
        />

        <View style={estilos.dadosAutor}>
          <Text style={[
            estilos.autor,
            { color: cores.texto },
          ]}>
            {conselho.autor}
          </Text>

          <Text style={[
            estilos.legenda,
            { color: cores.textoSecundario },
          ]}>
            {[
              traduzirPais(conselho.pais, idioma),
              formatarDataPublicacao(
                conselho.data,
                idioma
              ),
            ].filter(Boolean).join(' · ')}
          </Text>
        </View>

        {conselho.meuConselho && (
          <Pressable
            onPress={aoEditar}
            disabled={ocupado}
            hitSlop={10}
            accessibilityRole="button"
            style={({ pressed }) => [
              estilos.botaoEditar,
              (pressed || ocupado) &&
                estilos.pressionado,
            ]}
          >
            <Ionicons
              name="create-outline"
              size={24}
              color={cores.texto}
            />
          </Pressable>
        )}
      </View>

      {/* TÍTULO */}

      <Text style={[
        estilos.titulo,
        { color: cores.texto },
      ]}>
        {conselho.texto}
      </Text>

      {/* CATEGORIA */}

      <View style={estilos.categoria}>
        <Etiqueta
          titulo={rotuloCatalogo3(
            conselho.categoria,
            t
          )}
        />
      </View>

      {/* IMAGEM */}

      {!!conselho.imagem && (
        <Image
          source={{ uri: conselho.imagem }}
          style={estilos.imagem}
          resizeMode="cover"
        />
      )}

      {/* CONTEÚDO */}

      {!!conselho.descricao && (
        <Text style={[
          estilos.descricao,
          { color: cores.texto },
        ]}>
          {conselho.descricao}
        </Text>
      )}

      {/* CURTIDAS E COMENTÁRIOS */}

      <View style={estilos.interacoes}>
        <Pressable
          onPress={aoCurtir}
          disabled={ocupado}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={
            conselho.curtido
              ? t('grupo3.g086')
              : t('grupo3.g087')
          }
          accessibilityState={{
            selected: conselho.curtido,
            disabled: ocupado,
          }}
          style={({ pressed }) => [
            estilos.interacao,
            (pressed || ocupado) &&
              estilos.pressionado,
          ]}
        >
          <Ionicons
            name={
              conselho.curtido
                ? 'heart'
                : 'heart-outline'
            }
            size={24}
            color={
              conselho.curtido
                ? cores.perigo
                : cores.texto
            }
          />

          <Text style={[
            estilos.legenda,
            { color: cores.textoSecundario },
          ]}>
            {conselho.curtidas ?? 0}
          </Text>
        </Pressable>

        <View style={estilos.interacao}>
          <Ionicons
            name="chatbubble-outline"
            size={22}
            color={cores.texto}
          />

          <Text style={[
            estilos.legenda,
            { color: cores.textoSecundario },
          ]}>
            {conselho.comentarios ?? 0}
          </Text>
        </View>
      </View>

    </View>
  );
}

// ESTILOS

const estilos = StyleSheet.create({
  container: {
    gap: espacamentos.md,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacamentos.sm,
  },

  dadosAutor: {
    flex: 1,
  },

  autor: {
    fontSize: tipografia.subtitulo,
    fontWeight: '600',
  },

  legenda: {
    fontSize: tipografia.legenda,
  },

  titulo: {
    fontSize: tipografia.titulo,
    fontWeight: '700',
  },

  categoria: {
    alignSelf: 'flex-start',
  },

  imagem: {
    width: '100%',
    height: 210,
    borderRadius: raios.md,
  },

  descricao: {
    fontSize: tipografia.corpo,
    lineHeight: 24,
  },

  interacoes: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: espacamentos.lg,
    marginTop: espacamentos.sm,
  },

  interacao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacamentos.xs,
    paddingVertical: espacamentos.xs,
  },

  botaoEditar: {
    padding: espacamentos.xs,
  },

  pressionado: {
    opacity: 0.5,
  },
});