-- Stop, changing nothing, if any of these tables holds data.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM "BravOneProfile")
    OR EXISTS (SELECT 1 FROM "Case")
    OR EXISTS (SELECT 1 FROM "ClientOrg")
    OR EXISTS (SELECT 1 FROM "ClientOrgMember")
    OR EXISTS (SELECT 1 FROM "ClientOrgProfile")
    OR EXISTS (SELECT 1 FROM "MediationSession")
    OR EXISTS (SELECT 1 FROM "MediatorOrg")
    OR EXISTS (SELECT 1 FROM "MediatorOrgMember")
    OR EXISTS (SELECT 1 FROM "PollOption")
    OR EXISTS (SELECT 1 FROM "Post")
    OR EXISTS (SELECT 1 FROM "Vote")
  THEN
    RAISE EXCEPTION 'A table to be removed still holds data';
  END IF;
END $$;

-- DropForeignKey
ALTER TABLE "BravOneProfile" DROP CONSTRAINT "BravOneProfile_userId_fkey";

-- DropForeignKey
ALTER TABLE "Case" DROP CONSTRAINT "Case_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "ClientOrg" DROP CONSTRAINT "ClientOrg_adminId_fkey";

-- DropForeignKey
ALTER TABLE "ClientOrgMember" DROP CONSTRAINT "ClientOrgMember_orgId_fkey";

-- DropForeignKey
ALTER TABLE "ClientOrgMember" DROP CONSTRAINT "ClientOrgMember_userId_fkey";

-- DropForeignKey
ALTER TABLE "ClientOrgProfile" DROP CONSTRAINT "ClientOrgProfile_userId_fkey";

-- DropForeignKey
ALTER TABLE "MediationSession" DROP CONSTRAINT "MediationSession_bravOneId_fkey";

-- DropForeignKey
ALTER TABLE "MediationSession" DROP CONSTRAINT "MediationSession_caseId_fkey";

-- DropForeignKey
ALTER TABLE "MediationSession" DROP CONSTRAINT "MediationSession_clientId_fkey";

-- DropForeignKey
ALTER TABLE "MediatorOrg" DROP CONSTRAINT "MediatorOrg_ownerId_fkey";

-- DropForeignKey
ALTER TABLE "MediatorOrgMember" DROP CONSTRAINT "MediatorOrgMember_orgId_fkey";

-- DropForeignKey
ALTER TABLE "MediatorOrgMember" DROP CONSTRAINT "MediatorOrgMember_userId_fkey";

-- DropForeignKey
ALTER TABLE "PollOption" DROP CONSTRAINT "PollOption_postId_fkey";

-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_authorId_fkey";

-- DropForeignKey
ALTER TABLE "Vote" DROP CONSTRAINT "Vote_pollOptionId_fkey";

-- DropForeignKey
ALTER TABLE "Vote" DROP CONSTRAINT "Vote_userId_fkey";

-- DropTable
DROP TABLE "BravOneProfile";

-- DropTable
DROP TABLE "Case";

-- DropTable
DROP TABLE "ClientOrg";

-- DropTable
DROP TABLE "ClientOrgMember";

-- DropTable
DROP TABLE "ClientOrgProfile";

-- DropTable
DROP TABLE "MediationSession";

-- DropTable
DROP TABLE "MediatorOrg";

-- DropTable
DROP TABLE "MediatorOrgMember";

-- DropTable
DROP TABLE "PollOption";

-- DropTable
DROP TABLE "Post";

-- DropTable
DROP TABLE "Vote";

-- DropEnum
DROP TYPE "BravOneStatus";

-- DropEnum
DROP TYPE "CaseStatus";

-- DropEnum
DROP TYPE "OrgRole";

-- DropEnum
DROP TYPE "PostType";

-- DropEnum
DROP TYPE "SessionStatus";

