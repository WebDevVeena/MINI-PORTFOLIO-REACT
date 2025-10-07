import profile from '../assets/modal.jpg';

const Profile = () => {
    return(
        <div className="w-32 h-32 mx-auto p-1 rounded-full border-2 border-dashed border-blue-300">
            <img src={profile} className='w-full h-full rounded-full object-cover' />
        </div>
    )
}

export default Profile;