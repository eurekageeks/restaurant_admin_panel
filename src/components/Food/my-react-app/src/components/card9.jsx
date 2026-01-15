import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function ActionAreaCard3() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        
        {/* Optional Image */}
        {/* 
        <CardMedia
          component="img"
          height="140"
          image="/images/gravy.jpg"
          alt="Gravy Items"
        /> 
        */}

        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Gravy Items
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            
          </Typography>

          <List dense>
            <ListItem>
              <ListItemText primary="Paneer Butter Masala" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Chicken Curry" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Dal Tadka" />
            </ListItem>
          </List>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
