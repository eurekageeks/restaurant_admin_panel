import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function ActionAreaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Non veg
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           
          </Typography>
          <List>
            <ListItem>
              <ListItemText primary="Tandoori Chicken" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Fish Fry" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Chilli chicken" />
            </ListItem>
          </List>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
