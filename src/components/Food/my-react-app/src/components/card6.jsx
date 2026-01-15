import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function ActionAreaCard5() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardContent>
          {/* Veg Section */}
          <Typography gutterBottom variant="h5">
            
          </Typography>
          <Typography variant="body2" color="text.secondary">
            
          </Typography>

          {/* Non-Veg Section */}
          <Typography gutterBottom variant="h5" sx={{ mt: 2 }}>
            Non Veg
          </Typography>
          <Typography variant="body2" color="text.secondary">
            
          </Typography>

          <List dense>
            <ListItem>
              <ListItemText primary="Tangri Kebab" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Fish Tikka" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Chicken Changezi" />
            </ListItem>
          </List>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
