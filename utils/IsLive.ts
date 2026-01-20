export default function IsLive() {
    return !process.env.NEXT_PUBLIC_BACKEND_URI?.includes('uat');
}