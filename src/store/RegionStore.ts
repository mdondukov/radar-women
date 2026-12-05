import {IArea, IRegion, IRegionSelect} from "../types/region";
import {makeAutoObservable} from "mobx";

export class RegionStore {
    private _regions: IRegion[]
    private _selectRegion: IRegionSelect
    private _loading: boolean
    private _error: string | null
    // Free text for the printed result only: never sent to radar-api, not kept
    // across a reload (mdondukov/biom-tracker#10).
    private _district: string
    private _aimak: string

    constructor() {
        this._regions = []
        this._selectRegion = {regionId: -1, areaId: -1}
        this._loading = true
        this._error = null
        this._district = ""
        this._aimak = ""

        makeAutoObservable(this)
    }

    public setRegions = (regions: IRegion[]) => {
        this._regions = regions
    }

    public setSelectRegion = (select: IRegionSelect) => {
        this._selectRegion = select
    }

    public setDistrict = (district: string) => {
        this._district = district
    }

    public setAimak = (aimak: string) => {
        this._aimak = aimak
    }

    public get district() {
        return this._district
    }

    public get aimak() {
        return this._aimak
    }

    public setLoading = (loading: boolean) => {
        this._loading = loading
    }

    public setError = (error: string) => {
        this._error = error
    }

    public getRegion = (regionId: number): IRegion => {
        const region = this._regions.find(r => r.id === regionId)
        if (!region) throw Error(`Region not found (id: ${regionId})`)
        return region
    }

    public getRegionIdByCode = (code: string): number => {
        const region = this._regions.find(r => r.code === code)
        return region ? region.id : -1
    }

    public getArea = (areaId: number): IArea => {
        const area = this._regions.flatMap(r => r.areas).find(a => a.id === areaId)
        if (!area) throw Error(`Area not found (id: ${areaId})`)
        return area
    }

    public get selectRegion() {
        return this._selectRegion
    }

    /** Empty selection is {-1, -1}, not null — see the constructor. */
    public get isRegionSelected(): boolean {
        return this._selectRegion.regionId > 0 && this._selectRegion.areaId > 0
    }

    public get isLoading() {
        return this._loading
    }

    public get error() {
        return this._error
    }
}