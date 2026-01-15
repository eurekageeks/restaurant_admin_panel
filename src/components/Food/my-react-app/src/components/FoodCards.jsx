import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Grid from "@mui/material/Grid";

export default function FoodCards() {
  const [foodData, setFoodData] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/admin/food")
      .then((res) => res.json())
      .then((data) => setFoodData(data))
      .catch((err) => console.error(err));
  }, []);

  // Group food items by category_name
  const groupedData = foodData.reduce((acc, item) => {
    if (!acc[item.category_name]) acc[item.category_name] = [];
    acc[item.category_name].push(item);
    return acc;
  }, {});

  return (
    <Grid container spacing={3} style={{ padding: "20px" }}>
      {Object.entries(groupedData).map(([category, items]) => (
        <Grid item xs={12} sm={6} md={4} key={category}>
          <Card sx={{ padding: 2, minHeight: 200 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {category}
              </Typography>
              <List>
                {items.map((food) => (
                  <ListItem key={food.id} sx={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
                    <ListItemText primary={food.name} />
                    <Typography variant="body2">₹ {food.price}</Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
