import React from 'react';
import { Link } from 'react-router-dom'; // Add links for navigation
import { useSelector } from 'react-redux';
const Sidebar = ({ data }) => {
  const isloggedin = useSelector((state) => state.auth.isloggedIn)
  const role = useSelector((state) => state.auth.role)

  return (
    <div className=' text-white  text-center m-auto flex justify-around md:block     '>
      <Link  > <img width={125} className=' m-auto w-[125px] md:w-[100px] ' src={data.avater} alt="" /> <h1>{data.name}</h1>   </Link>
      {
        isloggedin && role == "user" ?
          <>
            <Link to={'/profile'}  >
              <img src="https://cdn3d.iconscout.com/3d/premium/thumb/favorite-photo-3d-icon-download-in-png-blend-fbx-gltf-file-formats--like-logo-image-picture-photography-pack-entertainment-icons-8222128.png?f=webp" className=' m-auto w-[125px] md:w-[100px] mt-0 md:mt-1 aspect-ratio-[3/2]  ' width={125} alt="" />
              Faviourts
            </Link>

            <Link to={'/profile/Orderhistory'}  > <img width={125} className=' m-auto w-[125px] md:w-[100px] mt-0 md:mt-3 ' src="https://cdn3d.iconscout.com/3d/premium/thumb/transaction-history-3d-icon-download-in-png-blend-fbx-gltf-file-formats--payment-report-banking-pack-business-icons-5512366.png" alt="" />  History </Link>
            <Link to={'/profile/setting'}  >
              <img src="https://cdn3d.iconscout.com/3d/premium/thumb/setting-3d-illustration-download-in-png-blend-fbx-gltf-file-formats--configuration-settings-optimization-options-elements-kit-8-pack-user-interface-illustrations-2389560.png?f=webp" width={125} className=' m-auto w-[125px] md:w-[100px] mt-0 md:mt-3  ' alt="" />
              Setting </Link>
          </> 
          : 
          <>
            <Link to={'/admin/profile/Addbooks'}  >
              <img src="https://cdn.iconscout.com/icon/premium/png-256-thumb/add-book-2078984-1757773.png" className=' m-auto w-[125px] md:w-[100px]  md:mt-1   ' width={125} alt="" />
              AddBook
            </Link>      
            <Link to={'/admin/profile'}   >
              <img src="data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20viewBox%3D%220%200%2042%2042%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22b%22%20x1%3D%22868.253%22%20x2%3D%22937.656%22%20y1%3D%22521.354%22%20y2%3D%22588.736%22%20gradientTransform%3D%22translate(-1161.097%20316.47)%20scale(1.34562)%22%20gradientUnits%3D%22userSpaceOnUse%22%20xlink%3Ahref%3D%22%23a%22%2F%3E%3ClinearGradient%20id%3D%22a%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2324f3d2%22%2F%3E%3Cstop%20offset%3D%22.394%22%20stop-color%3D%22%230674f0%22%2F%3E%3Cstop%20offset%3D%22.507%22%20stop-color%3D%22%236961b5%22%2F%3E%3Cstop%20offset%3D%22.813%22%20stop-color%3D%22%23f34660%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ee078d%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cg%20transform%3D%22translate(0%20-1010.362)%22%3E%3Crect%20width%3D%2242%22%20height%3D%2242%22%20y%3D%221010.362%22%20fill%3D%22url(%23b)%22%20rx%3D%228.876%22%20ry%3D%228.876%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20fill-rule%3D%22evenodd%22%20d%3D%22M9.475%201020.363a.5.5%200%200%200%20.05%201h2.585l2.924%2015.594a.5.5%200%200%200%20.492.406h15.078a.5.5%200%200%200%20.014%200%20.5.5%200%200%200%20.05%200h.163c.696%200%201.187.47%201.187%201%200%20.529-.491%201-1.187%201H15.424a.5.5%200%201%200%200%201h15.407c1.173%200%202.187-.867%202.187-2%200-1.013-.81-1.808-1.82-1.967l1.814-11.453a.5.5%200%200%200-.494-.578H13.69l-.674-3.594a.5.5%200%200%200-.49-.408h-3a.5.5%200%200%200-.05%200zm19.043%2020c-.822%200-1.5.677-1.5%201.5%200%20.822.678%201.5%201.5%201.5.823%200%201.5-.678%201.5-1.5%200-.823-.677-1.5-1.5-1.5zm-10%200c-.822%200-1.5.677-1.5%201.5%200%20.822.678%201.5%201.5%201.5.823%200%201.5-.678%201.5-1.5%200-.823-.677-1.5-1.5-1.5zm-4.64-14.998h3.181l.166%201.998h-2.972l-.375-1.998zm4.183%200h2.957v1.998h-2.79l-.167-1.998zm3.957%200h2v1.998h-2v-1.998zm3%200h2.957l-.166%201.998h-2.79v-1.998zm3.96%200h2.954l-.316%201.998H28.81l.166-1.998zm-14.538%202.998h2.87l.165%202h-2.66l-.375-2zm3.871%200h2.707v2h-2.54l-.167-2zm3.707%200h2v2h-2v-2zm3%200h2.707l-.166%202h-2.54v-2zm3.71%200h2.73l-.317%202h-2.58l.166-2zm-13.725%203h2.556l.166%202h-2.347l-.375-2zm3.558%200h2.457v2h-2.29l-.167-2zm3.457%200h2v2h-2v-2zm3%200h2.457l-.166%202h-2.29v-2zm3.46%200h2.505l-.316%202H28.31l.166-2zm-12.913%203h2.242l.168%202H15.94l-.375-2zm3.246%200h2.207v2h-2.041l-.166-2zm3.207%200h2v2h-2v-2zm3%200h2.207l-.166%202h-2.04v-2zm3.211%200h2.28l-.319%202h-2.129l.168-2zm-9.71%207c.281%200%20.5.218.5.5%200%20.282-.219.5-.5.5a.493.493%200%200%201-.5-.5c0-.282.217-.5.5-.5zm10%200c.281%200%20.5.218.5.5%200%20.282-.219.5-.5.5a.493.493%200%200%201-.5-.5c0-.282.217-.5.5-.5z%22%20color%3D%22%23000%22%20font-family%3D%22sans-serif%22%20font-weight%3D%22400%22%20overflow%3D%22visible%22%20style%3D%22line-height%3Anormal%3Btext-indent%3A0%3Btext-align%3Astart%3Btext-decoration-line%3Anone%3Btext-decoration-style%3Asolid%3Btext-decoration-color%3A%23000%3Btext-transform%3Anone%3Bblock-progression%3Atb%3Bisolation%3Aauto%3Bmix-blend-mode%3Anormal%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E" className=' m-auto w-[125px] rounded-full  md:w-[70px] mt-0 md:mt-1  ' alt="" />
              All Orders
            </Link>      
          </>
    }

    </div>
  );
};

export default Sidebar;
