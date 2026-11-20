// mobile/app/(tabs)/settings.tsx
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Platform,
  Linking,
  ActivityIndicator,
} from 'react-native';
import {
  getPrefs,
  savePrefs,
  clearPrefs,
  getCustomCities,
  removeCustomCity,
  UserPrefs,
} from '../../src/session';
import { api } from '../../src/api';
import { isDemo, getApiUrl, testarConexaoPlanilha } from '../../src/backend';
import { notify } from '../../src/utils/notify';

export default function SettingsScreen() {
  const [prefs, setPrefs] = useState<UserPrefs>({ nomeLancador: '', tipoSelecionado: null });
  const [nome, setNome] = useState('');
  const [customCities, setCustomCities] = useState<string[]>([]);
  const [testando, setTestando] = useState(false);
  const [msgTeste, setMsgTeste] = useState<string | null>(null);

  const carregarDados = async () => {
    const p = await getPrefs();
    setPrefs(p);
    setNome(p.nomeLancador);
    const cities = await getCustomCities();
    setCustomCities(cities);
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleSalvarNome = async () => {
    const nomeLimpo = nome.trim();
    if (!nomeLimpo) {
      notify('Erro', 'O nome não pode ser vazio.');
      return;
    }
    await savePrefs({ nomeLancador: nomeLimpo });
    notify('Sucesso', 'Nome atualizado com sucesso.');
  };

  const handleTrocarTipo = async (novoTipo: 'IRMAOS' | 'IRMAS') => {
    await savePrefs({ tipoSelecionado: novoTipo });
    setPrefs(prev => ({ ...prev, tipoSelecionado: novoTipo }));
  };

  const handleRemoverCidade = async (cidade: string) => {
    const updated = await removeCustomCity(cidade);
    setCustomCities(updated);
    notify('Removida', `Cidade "${cidade}" removida das opções personalizadas.`);
  };

  const handleLimparPrefs = () => {
    notify(
      'Limpar tudo',
      'Tem certeza que deseja limpar todas as preferências e voltar ao setup?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sim, limpar', style: 'destructive', onPress: async () => await clearPrefs() },
      ]
    );
  };

  const handleTestarConexao = async () => {
    setTestando(true);
    setMsgTeste(null);
    try {
      const res = await testarConexaoPlanilha();
      setMsgTeste(res.mensagem);
      notify(res.sucesso ? 'Conexão OK' : 'Aviso', res.mensagem);
    } catch (err: unknown) {
      const msg = (err as Error)?.message || 'Falha ao testar conexão';
      setMsgTeste(`Erro: ${msg}`);
      notify('Erro', msg);
    } finally {
      setTestando(false);
    }
  };

  const handleAbrirPlanilha = () => {
    const url =
      'https://docs.google.com/spreadsheets/d/1VNIxSLvhXmXb-vsHJ2DH_ejeO2T8Zqxks1ZfxQGrfkI/edit?gid=1290079576#gid=1290079576';
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      Linking.openURL(url);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Identificação</Text>
          <Text style={styles.label}>Nome do Lançador</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
            placeholderTextColor="#8E8E93"
          />
          <TouchableOpacity style={styles.button} onPress={handleSalvarNome}>
            <Text style={styles.buttonText}>Salvar Nome</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modo de Operação</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.typeBtn, prefs.tipoSelecionado === 'IRMAOS' && styles.typeBtnActive]}
              onPress={() => handleTrocarTipo('IRMAOS')}
            >
              <Text style={[styles.typeBtnText, prefs.tipoSelecionado === 'IRMAOS' && styles.typeBtnTextActive]}>Irmãos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typeBtn, prefs.tipoSelecionado === 'IRMAS' && styles.typeBtnActive]}
              onPress={() => handleTrocarTipo('IRMAS')}
            >
              <Text style={[styles.typeBtnText, prefs.tipoSelecionado === 'IRMAS' && styles.typeBtnTextActive]}>Irmãs</Text>
            </TouchableOpacity>
          </View>
        </View>

        {customCities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cidades Adicionadas ({customCities.length})</Text>
            {customCities.map((c) => (
              <View key={c} style={styles.cityCard}>
                <Text style={styles.cityNameText}>{c}</Text>
                <TouchableOpacity
                  onPress={() => handleRemoverCidade(c)}
                  style={styles.deleteCityBtn}
                  activeOpacity={0.7}
                >
                  <Text style={styles.deleteCityBtnText}>✕ Remover</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Integração com a Planilha</Text>
          <View style={styles.sheetCard}>
            <View style={styles.sheetHeaderRow}>
              <View style={styles.sheetBadgeContainer}>
                <Text style={styles.sheetStatusBadge}>🟢 CONECTADO</Text>
              </View>
              <Text style={styles.sheetRegion}>Ensaio Regional Jardinópolis</Text>
            </View>
            <Text style={styles.sheetSub}>
              Os lançamentos são gravados em tempo real na aba Dados Geral e totalizados na aba oficial do Ensaio.
            </Text>
            <TouchableOpacity style={styles.sheetLinkBtn} onPress={handleAbrirPlanilha} activeOpacity={0.8}>
              <Text style={styles.sheetLinkBtnText}>📊 Abrir Planilha Google ↗</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.testBtn, testando && styles.testBtnDisabled]}
              onPress={handleTestarConexao}
              disabled={testando}
              activeOpacity={0.8}
            >
              {testando ? (
                <ActivityIndicator size="small" color="#0F1115" />
              ) : (
                <Text style={styles.testBtnText}>⚡ Testar Conexão com a Planilha</Text>
              )}
            </TouchableOpacity>
            {msgTeste && (
              <View style={styles.testResultBox}>
                <Text style={styles.testResultText}>{msgTeste}</Text>
              </View>
            )}
          </View>

          <Text style={[styles.label, { marginTop: 16 }]}>Endpoint Ativo</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              {isDemo() ? 'Modo Demo (sem backend) — dados simulados' : getApiUrl() || api.defaults.baseURL}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.dangerButton} onPress={handleLimparPrefs}>
          <Text style={styles.dangerButtonText}>Limpar Preferências Locais</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>LançaEnsaio Unificado v2.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115' },
  content: { padding: 20, width: '100%', maxWidth: 520, alignSelf: 'center' },
  section: { marginBottom: 32 },
  sectionTitle: { color: '#34C759', fontSize: 18, fontWeight: '900', marginBottom: 16, textTransform: 'uppercase' },
  cityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#161922',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  cityNameText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  deleteCityBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 69, 58, 0.15)',
  },
  deleteCityBtnText: {
    color: '#FF453A',
    fontSize: 12,
    fontWeight: '800',
  },
  label: { color: '#E5E7EB', fontWeight: '700', marginBottom: 8, fontSize: 14 },
  input: {
    backgroundColor: '#232732',
    borderRadius: 12,
    padding: 16,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  button: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: { color: '#FFFFFF', fontWeight: '900', fontSize: 16 },
  row: { flexDirection: 'row', gap: 12 },
  typeBtn: {
    flex: 1,
    backgroundColor: '#232732',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  typeBtnActive: { borderColor: '#34C759', backgroundColor: 'rgba(52,199,89,0.1)' },
  typeBtnText: { color: '#FFFFFF', fontWeight: '700' },
  typeBtnTextActive: { color: '#34C759', fontWeight: '900' },
  infoBox: { backgroundColor: '#232732', borderRadius: 12, padding: 16, opacity: 0.8 },
  infoText: { color: '#9CA3AF', fontSize: 12, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  dangerButton: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF453A',
    alignItems: 'center',
  },
  dangerButtonText: { color: '#FF453A', fontWeight: '800' },
  sheetCard: {
    backgroundColor: '#161922',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(52, 199, 89, 0.3)',
    marginBottom: 8,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  sheetBadgeContainer: {
    backgroundColor: 'rgba(52, 199, 89, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(52, 199, 89, 0.4)',
  },
  sheetStatusBadge: {
    color: '#34C759',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  sheetRegion: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  sheetSub: {
    color: '#9CA3AF',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  sheetLinkBtn: {
    backgroundColor: '#232732',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  sheetLinkBtnText: {
    color: '#34C759',
    fontWeight: '800',
    fontSize: 14,
  },
  testBtn: {
    backgroundColor: '#34C759',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testBtnDisabled: {
    opacity: 0.6,
  },
  testBtnText: {
    color: '#0F1115',
    fontWeight: '900',
    fontSize: 14,
  },
  testResultBox: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(52, 199, 89, 0.25)',
  },
  testResultText: {
    color: '#E5E7EB',
    fontSize: 12,
    lineHeight: 16,
  },
  footer: { textAlign: 'center', color: '#4B5563', marginTop: 40, fontSize: 12 },
});
