import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type ListRenderItemInfo,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type Note = {
  id: string;
  title: string;
  details: string;
};

export default function HomeScreen() {
  const [items, setItems] = useState<Note[]>([
    {
      id: '1',
      title: 'React Native CRUD',
      details: 'Yangi item qoshish, tahrirlash va ochirishni sinab koring.',
    },
  ]);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const tint = useThemeColor({}, 'tint');
  const textColor = useThemeColor({}, 'text');
  const cardBackground = useThemeColor({ light: '#5ea1c3', dark: '#1C2022' }, 'background');
  const borderColor = useThemeColor({ light: '#3a8eb8', dark: '#2E3C42' }, 'text');

  const isEditing = editingId !== null;
  const buttonTitle = isEditing ? 'Saqlash' : 'Qoshish';

  const itemCountText = useMemo(() => `${items.length} ta item`, [items.length]);

  const resetForm = () => {
    setTitle('');
    setDetails('');
    setEditingId(null);
  };

  const onSubmit = () => {
    const normalizedTitle = title.trim();
    const normalizedDetails = details.trim();

    if (!normalizedTitle) return;

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, title: normalizedTitle, details: normalizedDetails }
            : item,
        ),
      );
      resetForm();
      return;
    }

    setItems((prev) => [
      {
        id: Date.now().toString(),
        title: normalizedTitle,
        details: normalizedDetails,
      },
      ...prev,
    ]);
    resetForm();
  };

  const onEdit = (item: Note) => {
    setTitle(item.title);
    setDetails(item.details);
    setEditingId(item.id);
  };

  const onDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  const renderItem = ({ item }: ListRenderItemInfo<Note>) => (
    <ThemedView style={[styles.itemCard, { backgroundColor: cardBackground, borderColor }]}>
      <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
      {item.details ? <ThemedText style={styles.itemDetails}>{item.details}</ThemedText> : null}
      <View style={styles.itemActions}>
        <Pressable
          style={[styles.smallButton, styles.editButton, { borderColor: tint }]}
          onPress={() => onEdit(item)}>
          <ThemedText style={[styles.editButtonText, { color: tint }]}>Tahrirlash</ThemedText>
        </Pressable>
        <Pressable style={[styles.smallButton, styles.deleteButton]} onPress={() => onDelete(item.id)}>
          <ThemedText style={styles.smallButtonText}>Ochirish</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        CRUD Notes
      </ThemedText>
      <ThemedText style={styles.subtitle}>{itemCountText}</ThemedText>

      <View style={[styles.formCard, { borderColor }]}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Sarlavha"
          placeholderTextColor="#8A959B"
          style={[styles.input, { color: textColor, borderColor }]}
        />
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="Tavsif (ixtiyoriy)"
          placeholderTextColor="#8A959B"
          multiline
          style={[styles.input, styles.multilineInput, { color: textColor, borderColor }]}
        />

        <View style={styles.formActions}>
          <Pressable style={[styles.primaryButton, { backgroundColor: tint }]} onPress={onSubmit}>
            <ThemedText style={styles.primaryButtonText}>{buttonTitle}</ThemedText>
          </Pressable>
          {isEditing ? (
            <Pressable style={[styles.secondaryButton, { borderColor }]} onPress={resetForm}>
              <ThemedText style={styles.secondaryButtonText}>Bekor qilish</ThemedText>
            </Pressable>
          ) : null}
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <ThemedText style={styles.emptyText}>Hali item yoq. Yuqoridan birinchi item qoshing.</ThemedText>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  formCard: {
    marginTop: 18,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  formActions: {
    flexDirection: 'row',
    gap: 8,
  },
  primaryButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  primaryButtonText: {
    color: '#ba5757',
    fontWeight: '700',
  },
  secondaryButton: {
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontWeight: '600',
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 24,
    gap: 10,
  },
  itemCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  itemDetails: {
    marginTop: 6,
    opacity: 0.8,
  },
  itemActions: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
  },
  smallButton: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  editButton: {
    backgroundColor: 'transparent',
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  deleteButton: {
    borderColor: '#CE4A4A',
    backgroundColor: '#CE4A4A',
  },
  smallButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  emptyText: {
    opacity: 0.65,
    textAlign: 'center',
    marginTop: 20,
  },
});
