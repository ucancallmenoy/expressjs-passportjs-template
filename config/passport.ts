import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import User from '../models/User.js';
import { comparePassword } from '../utils/password.js';
import { PassportUser, UserAttributes } from '../types/index.js';

passport.use(
  new LocalStrategy(
    {
      usernameField: 'email',
      passwordField: 'password',
    },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
          return done(null, false, { message: 'Invalid email or password' });
        }

        const isMatch = await comparePassword(password, (user as any).password);

        if (!isMatch) {
          return done(null, false, { message: 'Invalid email or password' });
        }

        return done(null, user as any);
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id: number, done) => {
  try {
    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
    });
    done(null, user as any);
  } catch (error) {
    done(error);
  }
});

export default passport;