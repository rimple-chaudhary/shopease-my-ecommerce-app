export default function Footer() {
	return (
		<footer className="bg-white border-t border-gray-200/60 shadow-[0_-1px_3px_rgba(0,0,0,0.05)]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex flex-col sm:flex-row justify-between items-center gap-2">
					<p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
					<p className="text-xs text-gray-400">Developed by Rimple Chaudhary</p>
				</div>
			</div>
		</footer>
	);
}
