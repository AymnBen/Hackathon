import { useState } from "react";
import UserLayout from "../../layouts/UserLayout";

const ListeOffre = () => {
  const [offreDisp, setOffreDisp] = useState()
  return (
    <UserLayout>
      <section className="px-10 mt-10">
        <div className="flex justify-between items-center mt-5 mb-10">
          <h1 className="text-4xl font-bold">Liste des offres</h1>
        </div>
      </section>
    </UserLayout>
  )
};

export default ListeOffre
