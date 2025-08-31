import React from 'react';
import { SafeAreaView, View, Text, Image, StyleSheet, ImageBackground } from 'react-native';
import IconGrid from 'components/IconGrid';
import Icon from 'react-native-vector-icons/Ionicons';
import 'global.css';

export default function App() {
  return (
    <ImageBackground source={require('./assets/pexels-eberhardgross-1367105.jpg')} className="flex-1" >
      <SafeAreaView className="flex-1">
        <View className="flex-1 p-4 bg-black/30">
          {/* iPhone-like Home Screen */}
          <View className="mb-4 flex-row justify-between">
            <Text className="text-lg text-white">18:00</Text>
            <View className="flex-row">
              <Text className="mr-2 text-white">📶</Text>
              <Text className="text-white">🔋 80%</Text>
            </View>
          </View>
          <IconGrid />
          {/* Dock */}
          <View className="absolute bottom-4 left-4 right-4 h-32 flex-row items-center justify-around rounded-2xl bg-white/10">
            <View className="items-center">
              <View className="h-20 w-20 rounded-xl bg-green-500">
                <Icon name="call" size={44} color="white" className='mx-4 my-4'/>
              </View>
              <Text className="mt-1 text-xs text-white">Phone</Text>
            </View>
            <View className="items-center">
              <View className="h-20 w-20 rounded-xl bg-blue-500">
                <Icon name="chatbubble-ellipses" size={44} color="white" className='mx-4 my-4'/>
              </View>
              <Text className="mt-1 text-xs text-white">Messages</Text>
            </View>
            <View className="items-center">
              <View className="h-20 w-20 rounded-xl bg-red-500">
                <Icon name="calendar" size={44} color="white" className='mx-4 my-4'/>
              </View>
              <Text className="mt-1 text-xs text-white">Calendar</Text>
            </View>
            <View className="items-center">
              <View className="h-20 w-20 rounded-xl bg-yellow-500">
                <Icon name="images" size={44} color="white" className='mx-4 my-4'/>
              </View>
              <Text className="mt-1 text-xs text-white">Photos</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
