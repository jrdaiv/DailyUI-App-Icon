import React from 'react';
import { View, Text } from 'react-native';
import Icon from "react-native-vector-icons/Ionicons";

const apps = [
    { id: '1', name: 'Camera', color: 'bg-gray-600', icon: 'camera' },
    { id: '2', name: 'Maps', color: 'bg-blue-600', icon: 'map' },
    { id: '3', name: 'Clock', color: 'bg-black', icon: 'time' },
    { id: '4', name: 'Weather', color: 'bg-sky-500', icon: 'cloud' },
    { id: '5', name: 'Notes', color: 'bg-yellow-400', icon: 'document' },
    { id: '6', name: 'Settings', color: 'bg-gray-500', icon: 'settings' },
    { id: '7', name: 'Mail', color: 'bg-blue-400', icon: 'mail' },
    { id: '8', name: 'Music', color: 'bg-red-600', icon: 'musical-notes' },
    { id: '9', name: 'News', color: 'bg-white/40', icon: 'newspaper' },
    { id: '10', name: 'Twitter', color: 'bg-blue-800', icon: 'logo-twitter' },
    { id: '11', name: 'Facebook', color: 'bg-blue-600', icon: 'logo-facebook' },
    { id: '12', name: 'Instagram', color: 'bg-pink-600', icon: 'logo-instagram' },
    { id: '13', name: 'Snapchat', color: 'bg-yellow-400', icon: 'logo-snapchat' },
    { id: '14', name: 'Calculator', color: 'bg-orange-400', icon: 'calculator' },
];

const IconGrid = () => {
  return (
    <View className='flex-1 flex-row flex-wrap mt-5'>
        {apps.map((app) => (
            <View key={app.id}>
                <View className={`w-20 h-20 m-2 ml-5 items-center justify-center rounded-xl ${app.color}`}>
                    <Icon name={app.icon} size={44} color="white" />
                </View>
                <Text className="text-xs ml-3 text-white text-center">
                    {app.name}
                </Text>
            </View>
        ))}
    </View>
  );
};

export default IconGrid;