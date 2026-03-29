import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [showName, setShowName] = useState(false);

  return (
    <View style={styles.container}>
      <Button title="Show Name" onPress={() => setShowName(true)} />
      {showName && (
        <Text style={styles.text}>Hi! my name is Tiago Rodrigues</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: "center", alignItems: "center"},
  text: {fontSize: 24, fontWeight: "bold", marginTop: 20},
});