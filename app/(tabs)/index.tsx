import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import styles from "./style";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState<{ email: string; password: string }[]>([]);

  const handleLogin = () => {
    if (email === "" || password === "") {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    setUsers([...users, { email, password }]);
    Alert.alert("Success", "Logged in Successfully");

    setEmail("");
    setPassword("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Add User" onPress={handleLogin} />

      <View style={styles.list}>
        {users.map((user, index) => (
          <Text key={index} style={styles.listItem}>
            {user.email} - {user.password}
          </Text>
        ))}
      </View>
    </View>
  );
}
