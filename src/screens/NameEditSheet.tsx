// Name edit for Profile (ANDROID_LAUNCH A1). It replaces Alert.prompt, which
// exists only on iOS and did nothing on Android. One small modal with the same
// field as Setup's name step, so both platforms get the same thing. Clearing
// the field still goes back to anonymous; cleanName in the store handles
// trim/cap/empty.

import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { color, font, radius, space } from '../theme';

export function NameEditSheet({
  visible,
  initial,
  onCancel,
  onSave,
}: {
  visible: boolean;
  initial: string;
  onCancel: () => void;
  onSave: (name: string) => void;
}) {
  const [value, setValue] = useState(initial);
  // Start from the stored name each time the sheet opens.
  useEffect(() => {
    if (visible) setValue(initial);
  }, [visible, initial]);

  return (
    <Modal
      visible={visible}
      transparent
      statusBarTranslucent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, justifyContent: 'center', padding: space.s8 }}
      >
        <Pressable
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)' }}
          onPress={onCancel}
          accessibilityLabel="Dismiss"
        />
        <View
          style={{
            backgroundColor: color.surface,
            borderRadius: radius.lg,
            borderWidth: 1,
            borderColor: color.divider,
            padding: space.s8,
          }}
        >
          <Text style={{ fontFamily: font.medium, fontSize: 17, color: color.text }}>Your name</Text>
          <Text
            style={{
              fontFamily: font.regular,
              fontSize: 14,
              lineHeight: 20,
              color: color.neutral400,
              marginTop: space.s2,
            }}
          >
            What should we call you? Leave it empty to stay anonymous.
          </Text>
          <TextInput
            value={value}
            onChangeText={setValue}
            onSubmitEditing={() => onSave(value)}
            placeholder="Your name"
            placeholderTextColor={color.neutral500}
            accessibilityLabel="Your name, optional"
            autoFocus
            autoCorrect={false}
            autoCapitalize="words"
            maxLength={20}
            returnKeyType="done"
            style={{
              backgroundColor: color.bg,
              borderWidth: 1,
              borderColor: color.neutral800,
              borderRadius: radius.md,
              paddingVertical: 12,
              paddingHorizontal: 14,
              fontFamily: font.regular,
              fontSize: 16,
              color: color.text,
              marginTop: space.s6,
            }}
          />
          <View style={{ flexDirection: 'row', gap: space.s4, marginTop: space.s8 }}>
            <Pressable
              onPress={onCancel}
              accessibilityRole="button"
              style={({ pressed }) => ({
                flex: 1,
                borderRadius: radius.md,
                paddingVertical: space.s4,
                alignItems: 'center',
                backgroundColor: pressed ? color.neutral800 : 'transparent',
                borderWidth: 1,
                borderColor: color.neutral800,
              })}
            >
              <Text style={{ fontFamily: font.medium, fontSize: 15, color: color.text }}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={() => onSave(value)}
              accessibilityRole="button"
              style={({ pressed }) => ({
                flex: 1,
                borderRadius: radius.md,
                paddingVertical: space.s4,
                alignItems: 'center',
                backgroundColor: pressed ? color.accent600 : color.accent500,
              })}
            >
              <Text style={{ fontFamily: font.medium, fontSize: 15, color: color.accent100 }}>Save</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
