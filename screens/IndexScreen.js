import { StyleSheet, Text, View, FlatList, Button } from 'react-native';
import React, { useContext } from 'react';
import BlogContext from '../context/BlogContext';

export default function IndexScreen() {
  const { data, addblockpost } = useContext(BlogContext); 

  return (
    <View>

      <Button title="Yeni Yazı Ekle" onPress={addblockpost} /> 
      
      <FlatList

        data={data} 

        keyExtractor={(blogPost) => blogPost.title}
        renderItem={({ item }) => {
          return <Text style={styles.listItem}>{item.title}</Text>;
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listItem: {
    padding: 10,
    borderBottomWidth: 1,
    
    borderBottomColor: '#ccc'
  }
});