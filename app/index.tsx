import { Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Card, Avatar, Text, Divider, Searchbar } from "react-native-paper";
import { useState } from "react";
import userData from "./data.json";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = userData.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Stack.Screen options={{ title: "User List" }} />

      <View style={{ padding: 10 }}>
        <Searchbar
          placeholder="Search user..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={{ marginBottom: 10 }}
        />

        <ScrollView>
          {filteredUsers.map((user) => (
            <Card
              key={user.photo_url}
              style={{ marginBottom: 12 }}
              elevation={3}
            >
              <Card.Title
                title={user.name}
                subtitle={user.email}
                left={(props) => (
                  <Avatar.Image
                    {...props}
                    source={{ uri: user.photo_url }}
                  />
                )}
              />
              <Divider />
              <Card.Content>
                <Text variant="bodyMedium">
                  This is a sample user from our database.
                </Text>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>
      </View>
    </>
  );
}