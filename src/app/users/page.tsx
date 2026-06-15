import UserModal from "@/components/modal/user-modal";
import UserTable from "@/components/table/user-table";
import React, { FC, Suspense } from "react";
import Loading from "../loading";

interface Props {
  searchParams: Promise<{ userId?: string }>;
}
const Users: FC<Props> = async ({ searchParams }) => {
  const { userId } = await searchParams;
  return (
    <div className="page">
      <h1 className="title">Kullanıcılar</h1>

      <Suspense fallback={<Loading styles="my-40" />}>
        <UserTable />
      </Suspense>

      {userId && <UserModal userId={userId} />}
    </div>
  );
};

export default Users;
