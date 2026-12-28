import { KeyboardAvoidingView, ScrollView, Keyboard, Platform } from 'react-native'

interface LeKeyboardAvoidProps {
  children: any
  contentContainerStyle?: any
  keyboardShouldPersistTaps?: 'handled' | 'always' | 'never'
}

export const LeKeyboardAvoid = ({
  children,
  contentContainerStyle,
  keyboardShouldPersistTaps = 'handled',
}: LeKeyboardAvoidProps) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={keyboardShouldPersistTaps}
        keyboardDismissMode="interactive"
        contentContainerStyle={contentContainerStyle}
        onScrollBeginDrag={() => Keyboard.dismiss()}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
