import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Modal, TouchableOpacity, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { Plus, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import useMealStore from 'src/stores/MealStore';
import { Colours } from '@library/styles';
import { MealType, CuisineOrigin, CUISINE_ORIGINS, MEAL_TYPES } from '@library/types';
import { fade } from '@library/utils/colours';

const AddMealForm = () => {
  const { addMeal } = useMealStore();
  const [name, setName] = useState('');
  const [mealType, setMealType] = useState<MealType>('dinner');
  const [origin, setOrigin] = useState<CuisineOrigin>('other');
  const [mainDish, setMainDish] = useState('');
  const [side, setSide] = useState('');
  const [additionalItem, setAdditionalItem] = useState('');

  const [typeModalVisible, setTypeModalVisible] = useState(false);
  const [originModalVisible, setOriginModalVisible] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !mainDish.trim() || !side.trim()) {
      // toast.error('Please fill in the required fields!');
      return;
    }

    addMeal({
      name: name.trim(),
      mealType,
      origin,
      mainDish: mainDish.trim(),
      side: side.trim(),
      additionalItem: additionalItem.trim() || undefined,
      id: '',
      createdAt: new Date(),
    });

    setName('');
    setMainDish('');
    setSide('');
    setAdditionalItem('');

    // toast.success('Meal idea added! 🎉');
  };

  const selectedMealLabel = MEAL_TYPES.find(t => t.value === mealType)?.label ?? mealType;
  const selectedOriginLabel = CUISINE_ORIGINS.find(o => o.value === origin)?.label ?? origin;

  return (
    <Container>
      <ContentWrapper>
        <HeaderRow>
          <IconBox>
            <Sparkles color={Colours.primary} size={16} />
          </IconBox>
          <HeaderText>Add Meal Idea</HeaderText>
        </HeaderRow>

        <FormScrollView>
          <FormSection>
            <FormLabel>Meal Name *</FormLabel>
            <TextInputStyled placeholder='e.g., Friday Curry Night' value={name} onChangeText={setName} />
          </FormSection>

          <PickerRow style={{ marginVertical: 8 }}>
            <PickerSection>
              <FormLabel>Type</FormLabel>
              <PickerButton onPress={() => setTypeModalVisible(true)}>
                <PickerButtonText>{selectedMealLabel}</PickerButtonText>
              </PickerButton>
            </PickerSection>

            <PickerSection>
              <FormLabel>Cuisine</FormLabel>
              <PickerButton onPress={() => setOriginModalVisible(true)}>
                <PickerButtonText>{selectedOriginLabel}</PickerButtonText>
              </PickerButton>
            </PickerSection>
          </PickerRow>

          <FormSectionAlt>
            <FormLabel>Main Dish *</FormLabel>
            <TextInputStyled placeholder='e.g., Indian Madras Curry' value={mainDish} onChangeText={setMainDish} />
          </FormSectionAlt>

          <FormSectionAlt>
            <FormLabel>Side *</FormLabel>
            <TextInputStyled placeholder='e.g., Pilau Rice' value={side} onChangeText={setSide} />
          </FormSectionAlt>

          <FormSectionAlt>
            <FormLabel>Extra (Optional)</FormLabel>
            <TextInputStyled placeholder='e.g., Naan Bread' value={additionalItem} onChangeText={setAdditionalItem} />
          </FormSectionAlt>

          <SubmitButton onPress={handleSubmit} style={{ marginTop: 8 }}>
            <GradientButtonFill colors={Colours.gradientWarm} end={{ x: 0.85, y: 0.85 }} start={{ x: 0.15, y: 0.15 }} />
            <Plus size={18} color={Colours.primaryText} />
            <SubmitButtonText>Add Meal</SubmitButtonText>
          </SubmitButton>
        </FormScrollView>
      </ContentWrapper>

      <Modal visible={typeModalVisible} transparent animationType='slide'>
        <ModalOverlay>
          <ModalContent>
            <ModalScrollView>
              {MEAL_TYPES.map(t => (
                <ModalOption
                  key={t.value}
                  onPress={() => {
                    setMealType(t.value as MealType);
                    setTypeModalVisible(false);
                  }}
                >
                  <ModalOptionText>
                    {t.emoji} {t.label}
                  </ModalOptionText>
                </ModalOption>
              ))}
            </ModalScrollView>
            <ModalCloseButton onPress={() => setTypeModalVisible(false)}>
              <ModalCloseText>Close</ModalCloseText>
            </ModalCloseButton>
          </ModalContent>
        </ModalOverlay>
      </Modal>

      <Modal visible={originModalVisible} transparent animationType='slide'>
        <ModalOverlay>
          <ModalContent>
            <ModalScrollView>
              {CUISINE_ORIGINS.map(o => (
                <ModalOption
                  key={o.value}
                  onPress={() => {
                    setOrigin(o.value as CuisineOrigin);
                    setOriginModalVisible(false);
                  }}
                >
                  <ModalOptionText>
                    {o.emoji} {o.label}
                  </ModalOptionText>
                </ModalOption>
              ))}
            </ModalScrollView>
            <ModalCloseButton onPress={() => setOriginModalVisible(false)}>
              <ModalCloseText>Close</ModalCloseText>
            </ModalCloseButton>
          </ModalContent>
        </ModalOverlay>
      </Modal>
    </Container>
  );
};

// Styled Components
const Container = styled(View)`
  box-shadow: 0px 4px 4.65px 0px rgba(0, 0, 0, 0.27);
  background-color: ${Colours.background};
  border: 1px solid ${Colours.border};
  border-radius: 24px;
  overflow: hidden;
`;

const ContentWrapper = styled(View)`
  padding: 16px 20px 20px;
`;

const HeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const IconBox = styled(View)`
  width: 32px;
  height: 32px;
  border-radius: 12px;
  background-color: ${fade(Colours.primary, 0.2)};
  justify-content: center;
  align-items: center;
`;

const HeaderText = styled(Text)`
  font-size: 18px;
  font-weight: 700;
  color: ${Colours.foreground};
`;

const FormScrollView = styled(ScrollView)``;

const FormSection = styled(View)`
  margin-bottom: 8px;
`;

const FormSectionAlt = styled(View)`
  margin: 8px 0;
`;

const FormLabel = styled(Text)`
  font-size: 12px;
  font-weight: 600;
  color: ${Colours.mutedText};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const TextInputStyled = styled(TextInput)`
  height: 48px;
  border-radius: 12px;
  padding-horizontal: 12px;
  background-color: ${Colours.cardBackground};
  border: 1px solid ${Colours.border};
  color: ${Colours.foreground};
  margin-top: 4px;
`;

const PickerRow = styled(View)`
  flex-direction: row;
  gap: 12px;
`;

const PickerSection = styled(View)`
  flex: 1;
`;

const PickerButton = styled(Pressable)`
  height: 48px;
  border-radius: 12px;
  padding-horizontal: 12px;
  flex-direction: row;
  align-items: center;
  border: 1px solid ${Colours.border};
  justify-content: space-between;
  margin-top: 4px;
`;

const PickerButtonText = styled(Text)`
  color: ${Colours.foreground};
`;

const SubmitButton = styled(Pressable)`
  width: 100%;
  height: 48px;
  border-radius: 12px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  overflow: hidden;
`;

const SubmitButtonText = styled(Text)`
  font-size: 16px;
  font-weight: 700;
  color: ${Colours.primaryText};
`;

const ModalOverlay = styled(View)`
  flex: 1;
  justify-content: flex-end;
  background-color: rgba(0, 0, 0, 0.4);
`;

const ModalContent = styled(View)`
  background-color: ${Colours.cardBackground};
  border-top: 2px solid ${Colours.border};
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  max-height: 50%;
`;

const ModalScrollView = styled(ScrollView)``;

const ModalOption = styled(TouchableOpacity)`
  padding: 12px 16px;
  border-bottom: 1px solid ${Colours.border};
`;

const ModalOptionText = styled(Text)`
  color: ${Colours.foreground};
`;

const ModalCloseButton = styled(Pressable)`
  padding: 16px;
  align-items: center;
`;

const ModalCloseText = styled(Text)`
  color: ${Colours.primary};
`;

const GradientButtonFill = styled(LinearGradient)`
  position: absolute;
  inset: 0;
`;

export default AddMealForm;
