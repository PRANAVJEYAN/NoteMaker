import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import { getProfile } from '../services/authService';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { user, setAuthState } = useAuth();
  const { showToast } = useToast();
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(!user);
  const [photo, setPhoto] = useState(localStorage.getItem('noteMakerProfileImage') || '');

  useEffect(() => {
    if (!profile) {
      getProfile()
        .then((response) => {
          setProfile(response.data.user);
          setAuthState((prev) => ({ ...prev, user: response.data.user }));
        })
        .catch(() => {
          showToast('error', 'Could not load profile');
        })
        .finally(() => setLoading(false));
    }
  }, [profile]);

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem('noteMakerProfileImage', reader.result);
      setPhoto(reader.result);
      showToast('success', 'Profile picture updated locally');
    };
    reader.readAsDataURL(file);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-slate-200 bg-slate-100 dark:border-slate-700">
            {photo ? <img src={photo} alt="Profile" className="h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center text-4xl text-slate-500 dark:text-slate-400">{profile?.name?.charAt(0)}</span>}
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{profile?.name}</h1>
          <p className="text-slate-600 dark:text-slate-300">{profile?.email}</p>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm text-slate-500" />
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Profile details</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-slate-500">Full name</p>
            <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{profile?.name}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-slate-500">Email address</p>
            <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{profile?.email}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-slate-500">Member since</p>
            <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{new Date(profile?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
