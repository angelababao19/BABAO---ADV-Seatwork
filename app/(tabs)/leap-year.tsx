import React, { useState } from 'react';
import { StyleSheet, TextInput, Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const LeapYearScreen = () => {
  const [year, setYear] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const isLeapYear = (y: number) => {
    if (y % 4 !== 0) {
      return false;
    } else if (y % 100 !== 0) {
      return true;
    } else if (y % 400 !== 0) {
      return false;
    } else {
      return true;
    }
  };

  const check = () => {
    const y = parseInt(year, 10);
    if (isNaN(y)) {
      setResult('Please enter a valid year');
      return;
    }

    setResult(`${y} ${isLeapYear(y) ? 'is a leap year.' : 'is not a leap year.'}`);
  };

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.card}>
        <ThemedText type="title">Leap Year Checker 💖</ThemedText>
        <ThemedText>Type a year and tap check — cute results await!</ThemedText>

        <TextInput
          style={styles.input}
          value={year}
          onChangeText={setYear}
          keyboardType="numeric"
          placeholder="e.g. 2024"
          placeholderTextColor="#b66ca6"
        />

        <Pressable onPress={check} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <ThemedText type="defaultSemiBold">Check ✨</ThemedText>
        </Pressable>

        {result ? (
          <View style={styles.resultBox}>
            <ThemedText>{result.includes('not') ? '😿 ' + result : '🎉 ' + result}</ThemedText>
          </View>
        ) : null}
      </View>
    </ThemedView>
  );
};

export default LeapYearScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff0f6',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#ffb6da',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffbfdc',
    padding: 12,
    borderRadius: 12,
    fontSize: 18,
    marginTop: 6,
  },
  button: {
    backgroundColor: '#ff4da6',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  resultBox: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#fff0f6',
  },
});
