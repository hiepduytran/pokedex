import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView } from 'react-native';

const details = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const params = useLocalSearchParams();

    return (
        <>
            <Stack.Screen options={{ title: params?.name as string }}></Stack.Screen>
            <ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}></ScrollView>
        </>
    )
}

export default details
