import { X } from 'lucide-react'
import { useState } from 'react';
import avatars from '../../data/avatars.js';

export function AvatarSelector({ dialogRef, profile, setProfile }) {
  const [draftAvatar, setDraftAvatar] = useState(profile.avatar ?? "cat");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setProfile((cur) => ({...cur, avatar: draftAvatar }))
    dialogRef.current.close();
  };
  
  return (
    <dialog ref={dialogRef}>
      <form onSubmit={handleSubmit}>
        <div className="form-header">
          <p>Avatar Selector</p>
          <button type="button" onClick={() => dialogRef.current.close()}>
            <X />
          </button>
        </div>

        <div className='icon-selector avatar-btn'>
          {avatars.map((avatar) => (
            <label key={avatar.id} htmlFor={avatar.id} className="avatar-pic">
              <input
                id={avatar.id}
                name='avatar-radio'
                type="radio"
                className="edit-btn avatar-btn"
                onChange={() => setDraftAvatar(avatar.id)}
              />
              <img className="avatar-selector" src={avatar.src} />
            </label>
          ))}
        </div>

        <button type="submit" className='submit-form-btn'>
          Select
        </button>
      </form>
    </dialog>
  );
}