import { useState } from 'react';

// icons

function Card({ item }: { item: any }) {
  const [likeState, setLikeState] = useState();
  const [saveState, setSaveState] = useState();
  const [commentState, setCommentState] = useState();
  const [toItemState, setToItemState] = useState();
  // functions
  const handleLike = () => {
    alert('Liked');
  };
  const handleSave = () => {
    alert('Saved');
  };
  const handleComment = () => {
    alert('Commented');
  };
  const handleToItem = () => {
    alert('To Item');
  };
  return (
    <div className='w-full flex justify-center items-center p-4'>
      {/* card */}
      <div className='flex flex-col bg-gray-800/20 rounded-t-3xl aspect-9/16 max-w-[1080] w-[50%] shadow-2xl shadow-gray-800'>
        {/* picture */}
        <img
          src={item.imageUrl}
          alt={item.name}
          className='h-full w-full object-cover rounded-t-3xl max-w-1080'
        />
        <div className='flex justify-between p-4 bg-white rounded-b-3xl items-center'>
          {/* save */}
          <div
            className=' hover:cursor-pointer hover:bg-gray-300 border border-gray-600 rounded-2xl p-2'
            onClick={handleSave}
          >
            save
          </div>
          {/* like */}
          <div
            className=' hover:cursor-pointer hover:bg-gray-300 border border-gray-600 rounded-2xl p-2'
            onClick={handleLike}
          >
            like
          </div>
          {/* comments */}
          <div
            className='hover:cursor-pointer hover:bg-gray-300  border border-gray-600 rounded-2xl p-2'
            onClick={handleComment}
          >
            Comments
          </div>
          {/* to item */}
          <div
            className='hover:cursor-pointer hover:bg-gray-300  border border-gray-600 rounded-2xl p-2'
            onClick={handleToItem}
          >
            To Item
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
