import express from 'express';
import cors  from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import path from 'path';
import passport from 'passport';
import flash from 'connect-flash';

import routes from './routes/index';
import config from './config';
import connect from './utils/mongoose';
import { localPassport, serializer, deserializer } from './utils/passport';

connect(config.dbUri);

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(require('express-session')({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: false
}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(passport.initialize());
app.use(flash());
app.use(passport.session());

passport.use(localPassport);
passport.serializeUser(serializer);
passport.deserializeUser(deserializer);

app.use('/', routes);

app.set('port', (process.env.PORT || 8000));
app.listen(app.get('port'), () => console.log(`Server is running on port ${app.get('port')}`));
